import  express  from "express";
import 'dotenv/config'
import bootstrap from "./src/bootstrap.js";
import "./src/db/model/productModel.js"
const app = express();



bootstrap(app, express)