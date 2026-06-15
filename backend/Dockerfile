ARG NODE_VERSION=22
FROM node:${NODE_VERSION}-alpine

COPY . .

RUN npm install

# Build with TypeScript compiler directly (bypassing prebuild)
RUN npx tsc

CMD ["npm", "run", "start"]