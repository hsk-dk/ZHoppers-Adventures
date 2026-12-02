# Bygges fra repoets rod: docker compose up -d --build  (se server/README.md)
FROM node:22-alpine
WORKDIR /app
COPY server/package.json server/server.js ./
COPY index.html three.min.js ./public/
ENV PORT=8787
EXPOSE 8787
USER node
CMD ["node", "server.js"]
