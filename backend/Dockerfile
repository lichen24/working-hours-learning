FROM node:20.10.0-bullseye-slim

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

ENV PORT=3001
EXPOSE 3001

CMD ["npm", "run", "start"]