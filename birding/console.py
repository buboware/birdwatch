"""Use the local language even before Python dependencies are installed."""
import locale
import os


def message(zh, en):
    language = os.environ.get('BIRD_LANG') or os.environ.get('LC_ALL') or os.environ.get('LC_MESSAGES')
    if not language:
        try:
            language = locale.getlocale()[0]
        except (ValueError, locale.Error):
            pass
    language = language or os.environ.get('LANG') or 'en'
    return zh if language.lower().startswith(('zh', 'chinese')) else en
