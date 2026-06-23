FROM node:20-alpine

RUN apk add --no-cache wget

WORKDIR /app

RUN wget -O server.js https://raw.githubusercontent.com/bxbzzbbbm-cmyk/special-meme/refs/heads/main/server.js

RUN npm install express

ENV PORT=5900

EXPOSE 5900

CMD ["node", "server.js"]
