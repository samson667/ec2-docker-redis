import express from 'express'
import homeRoute from './route/home.js'
import { fileURLToPath } from 'url';
import path from 'path';
let app = express()


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const publicDirPath = path.join(__dirname, 'public');

app.use(express.static(publicDirPath));

app.use("/" , homeRoute)


app.listen(3000,()=>{
    console.log("server is running...")
})