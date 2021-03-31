FROM node:lts-alpine3.13 AS compile-image

#specify the workspace folder
WORKDIR /opt/ng
COPY package.json ./
#install git on the compile-image (for some of the packages used in PSW fetch the code using git instead of npm [currency flags])
RUN apk add --no-cache git
#install dependencies
RUN npm install

ENV PATH="./node_modules/.bin:$PATH"
COPY . ./
RUN ng build

FROM nginx:stable-alpine
COPY --from=compile-image /opt/ng/dist/PSW /usr/share/nginx/html
