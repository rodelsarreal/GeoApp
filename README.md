# API Docs 
- run npm install to install dependencies
- create a mysql database with the name geoapi_db 
 - refer to config.json 
- then run npx sequelize-cli db:migrate to create tables
 - if you wish to undo, run npx sequelize-cli db:migrate:undo:all to undo the migrations
- then run npx sequelize-cli db:seed:all to seed sample user creds 
- run npm run dev to run the server  

# NOTE!
- ensure you create a .env file for the api with the following variables 
PORT
JWT_SECRET

# Frontend Docs 
- run npm install to install dependencies 
- then run npm run dev to start web app