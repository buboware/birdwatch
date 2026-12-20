FROM python:3.12-slim
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 BIRD_DATA=/var/lib/observatory
WORKDIR /opt/observatory
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt \
 && mkdir -p /var/lib/observatory \
 && chown 10001:10001 /var/lib/observatory
COPY birding/ ./birding/
COPY static/ ./static/
COPY templates/ ./templates/
COPY server.py CREDITS.txt curation.json ./
COPY tools/backup.py tools/stats.py tools/stats.html ./tools/
USER 10001:10001
VOLUME ["/var/lib/observatory"]
EXPOSE 8746
HEALTHCHECK --interval=30s --timeout=4s --start-period=15s --retries=3 CMD python -c "import urllib.request as r; r.urlopen('http://127.0.0.1:8746/healthz',timeout=3).close()"
CMD ["python","server.py","--host","0.0.0.0","--port","8746"]
