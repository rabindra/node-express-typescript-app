import type { Request,Response, NextFunction } from "express"
import { ResponseResult, Status } from "../data/params.js";

export const validateNumericId = (
    req: Request<{id:string}>, 
    res: Response<ResponseResult>, 
    next: NextFunction
) => {

    const {id} = req.params;

    if(!/^\d+$/.test(id)) {
        res.status(400).json(
            {
                    "status": Status.ERROR,
                    "message":"Pet ID must be a number."
                }
        )
    } else{
        next()
    }
}


export const passAuth = (
    req: Request<{}, unknown, {},{password:string}>, 
    res: Response<ResponseResult>, 
    next: NextFunction
) => {
    const {password} = req.query

    if(password && password === 'pass2App'){
        next()
    }else{
        res.status(401).json(
            {
                    "status": Status.ERROR,
                    "message":"Unauthorized error. Please pass a password."
                }
        )
    }
}