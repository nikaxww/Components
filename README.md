# Components
npm create vite@latest 
npm i react-router-dom      
npm init -y 
npm install mysql2  
npm i express
npm i body-parser
npm i cors                                              
npm i nodemon                                                                    




import { connection } from "./connectDB.js";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

app.use(cors());

app.use(bodyParser.urlencoded());
app.use(bodyParser.json());






app.listen(3001, function () {
  console.log("web server listening on port 3001");
});
