FROM mcr.microsoft.com/devcontainers/universal:2

USER root

RUN npm install -g npm@latest

ENV NEXT_TELEMETRY_DISABLED=1 \
    API_BASE_URL=http://127.0.0.1:3001 \
    PORT=3001

USER codespace
