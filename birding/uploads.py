"""Only known camera proof sizes are accepted. Re-encode to discard client metadata."""
import base64
import binascii
import io
import re
import threading
import unicodedata
from PIL import Image
from fastapi import HTTPException
from pydantic import BaseModel, ConfigDict, Field
from typing import Literal


class Body(BaseModel):
    model_config = ConfigDict(extra="forbid",str_strip_whitespace=True,strict=True)


class Name(Body):
    name: str = Field(max_length=64)


class Access(Body):
    code: str = Field(max_length=100)


class Publication(Body):
    account: str = Field(max_length=48)
    shot: str = Field(pattern=r"^\d{13}-[a-z0-9]{2,36}$")
    title: str = Field(default="",max_length=40)
    note: str = Field(default="",max_length=300)
    subject: str = Field(min_length=1,max_length=100)
    lens: Literal['camera','thermal','drone']
    mm: int = Field(ge=0,le=8000)
    sun: int = Field(ge=0,le=3)
    jpeg: str = Field(max_length=3_000_000)


class Comment(Body):
    body: str = Field(min_length=1,max_length=360)
    reply: int | None = Field(default=None,gt=0,lt=2**62)


class Feedback(Body):
    body: str = Field(min_length=1,max_length=500)


class Vote(Body):
    liked: bool


class Receipt(Body):
    through: int = Field(default=0,ge=0,lt=2**62)
    photo: int | None = Field(default=None,gt=0,lt=2**62)


def clean_name(value: str):
    name = unicodedata.normalize('NFKC',value).strip()
    folded = name.casefold()
    if not (1 <= len(name) <= 16 and any(c.isalnum() for c in name)
            and all(c.isalnum() or c in '-_·' for c in name)):
        raise HTTPException(422,'用户名可用 1–16 个汉字、字母、数字、下划线、短横线或间隔号。')
    if folded in {'观鸟模拟器','buboware','官方精选','官方','系统','管理员','admin'}:
        raise HTTPException(409,'这个名字已被保留，换一个试试。')
    return name,folded


def plain(s: str):
    if any(unicodedata.category(c) in {'Cc','Cs'} and c!='\n' or c in '\u202a\u202b\u202c\u202d\u202e\u2066\u2067\u2068\u2069' for c in s):
        raise HTTPException(422,'请移除内容中的特殊控制符。')
    return s.strip()


_slots = threading.BoundedSemaphore(1)


def encode_proof(jpeg: str):
    prefix = 'data:image/jpeg;base64,'
    if not jpeg.startswith(prefix):
        raise HTTPException(422,'请在游戏相册里选择拍摄的照片。')
    try:
        raw = base64.b64decode(jpeg[len(prefix):],validate=True)
        with _slots, Image.open(io.BytesIO(raw), formats=('JPEG',)) as source:
            if source.size not in {(810,1440),(1440,810)}:
                raise ValueError
            portrait = source.height>source.width
            photo = source.convert('RGB')
            photo.info.clear()
            full = io.BytesIO()
            photo.save(full,'WEBP',quality=93,method=4)
            tile = io.BytesIO()
            photo.thumbnail((720,720),Image.Resampling.LANCZOS)
            photo.save(tile,'WEBP',quality=85,method=4)
            return portrait,full.getvalue(),tile.getvalue()
    except (binascii.Error,ValueError,OSError,Image.DecompressionBombError,OverflowError,SyntaxError) as e:
        raise HTTPException(422,'照片内容不完整，请从相册重新发布。') from e
