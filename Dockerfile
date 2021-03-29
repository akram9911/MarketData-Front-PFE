FROM node:lts-alpine3.13 AS compile-image

#specify the workspace folder
WORKDIR /opt/ng
COPY package.json ./
#install git on the compile-image
RUN apk add --no-cache git
#install dependencies
RUN npm install

ENV PATH="./node_modules/.bin:$PATH"
COPY . ./
RUN ng build

FROM nginx:stable-alpine
#COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=compile-image /opt/ng/dist/PSW /usr/share/nginx/html
