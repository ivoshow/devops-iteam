# syntax=docker/dockerfile:1

# ---------- Estágio 1: build (Node 22, mesma versão do CI e do dev local) ----------
FROM node:22-alpine AS build
WORKDIR /app

# Copia só os manifestos primeiro para aproveitar o cache da camada de dependências
COPY package.json package-lock.json ./
RUN npm ci

# Copia o código-fonte, roda os testes (falha o build se quebrarem) e gera dist/
COPY src/ ./src/
COPY scripts/ ./scripts/
COPY test/ ./test/
RUN npm test && npm run build

# ---------- Estágio 2: runtime (apenas arquivos estáticos, sem Node) ----------
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

# Imagem já roda como usuário não-root (uid 101) e escuta na porta 8080
COPY --from=build --chown=101:101 /app/dist/ /usr/share/nginx/html/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
