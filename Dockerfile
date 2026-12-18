FROM node:22.23.4-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV NEXT_PUBLIC_VERSION="v1.0.0"

RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]