"""Take an online, consistent SQLite snapshot without touching local browser albums."""
from pathlib import Path
import argparse
import sqlite3
import os
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from birding.console import message


def main():
    default = Path(os.environ.get('BIRD_DATA') or Path(__file__).resolve().parents[1]/'data')
    parser = argparse.ArgumentParser(description=message('创建并校验数据库的在线备份。', __doc__))
    parser.add_argument('file', type=Path, help=message("新备份文件的完整路径", "Full path to a new backup file"))
    parser.add_argument('--data', type=Path, default=default, help=message("当前数据库所在目录", "Directory containing the live database"))
    args = parser.parse_args()
    live = (args.data/'observatory.db').resolve(strict=True)
    path = args.file.resolve()
    if (Path(__file__).resolve().parents[1]/'static') in path.parents:
        raise SystemExit(message("请选择网站 static 目录以外的私有路径。", "Choose a private location outside the public static directory."))
    path.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    with sqlite3.connect(live.as_uri()+'?mode=ro',uri=True) as db:
        if not db.execute("SELECT 1 FROM sqlite_master WHERE name='photos' AND type='table'").fetchone():
            raise SystemExit(message("未找到观鸟模拟器数据库。", "No Birdwatching Simulator database found."))
        path.touch(mode=0o600,exist_ok=False)
        try:
            writable=sqlite3.connect(path)
            try:
                db.backup(writable,pages=128,sleep=.1)
                writable.execute('PRAGMA journal_mode=DELETE')
                if writable.execute('PRAGMA quick_check').fetchone()[0]!='ok':
                    raise RuntimeError(message("备份校验失败。", "Backup integrity check failed."))
            finally:
                writable.close()
        except Exception:
            path.unlink(missing_ok=True)
            raise
    print(message("已保存", "Saved"),path)


if __name__=='__main__':
    main()
