# syntax=docker/dockerfile:1

ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine

WORKDIR /app

COPY package.json package-lock.json .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Setup Artifactory authentication
RUN --mount=type=secret,id=ARTIFACTORY_ACCESS_TOKEN,env=ARTIFACTORY_ACCESS_TOKEN \
    --mount=type=secret,id=ARTIFACTORY_URL,env=ARTIFACTORY_URL \
  echo "registry=https://${ARTIFACTORY_URL}/api/npm/npm/" >> ~/.npmrc && \
  echo "//${ARTIFACTORY_URL}/api/npm/npm/:always-auth=true" >> ~/.npmrc && \
  echo "//${ARTIFACTORY_URL}/api/npm/npm/:_authToken=${ARTIFACTORY_ACCESS_TOKEN}" >> ~/.npmrc

# Install dependencies with authentication
RUN --mount=type=secret,id=ARTIFACTORY_ACCESS_TOKEN,env=ARTIFACTORY_ACCESS_TOKEN \
    --mount=type=secret,id=ARTIFACTORY_URL,env=ARTIFACTORY_URL \
  npm install

# Install serve with authentication
RUN --mount=type=secret,id=ARTIFACTORY_ACCESS_TOKEN,env=ARTIFACTORY_ACCESS_TOKEN \
    --mount=type=secret,id=ARTIFACTORY_URL,env=ARTIFACTORY_URL \
  npm i -g serve

COPY . .

RUN npm run build

EXPOSE 3000

CMD [ "serve", "-s", "dist" ]