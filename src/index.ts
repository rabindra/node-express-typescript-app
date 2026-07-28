
import express from 'express';
import type { Express, Request, Response } from 'express';
import { Status, ResponseResult } from './data/params.js';
import {petRouter} from './routes/pets.routes.js'
import cors from 'cors';

const app: Express = express();
const PORT = process.env.PORT || 8080 

app.use(cors());

app.use('/pets', petRouter);

app.use((req:Request, res:Response<ResponseResult>)=>{
    res.status(404).json({
        "status": Status.ERROR,
        "message":"No route found."
    });
});

app.listen(PORT,()=>{
    console.log(`Listening on Port: ${PORT}`)
});