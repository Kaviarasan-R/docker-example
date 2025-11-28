FROM node:24.11.1

# create working dir name called app inside container
WORKDIR /app

# copy package*.json from <host> to <container>
COPY package*.json ./

RUN npm install

# copy everything from <host> to <container> except files in .dockerignore
COPY . /app

# env's get replaced by docker-compose.yml
# ENV MESSAGE="Hello from kavi"
# ENV DATABASE_URI="mongodb://kavi:root@mongo:27017/?authSource=admin"

# just information, not use if docker-compose.yml is used
# EXPOSE 3000

# cmd's get replaced by docker-compose.yml
# CMD ["node", "index.js"]
