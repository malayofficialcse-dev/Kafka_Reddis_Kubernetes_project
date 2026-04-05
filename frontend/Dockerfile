FROM node:18
WORKDIR /app
COPY . .
RUN num install
RUN npm run build
CMD ["npm","start"]