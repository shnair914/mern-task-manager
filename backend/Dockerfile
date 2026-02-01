FROM node:23.10.0

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .  

CMD ["npm", "run", "dev"]