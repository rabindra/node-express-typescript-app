
import type { Request, Response} from 'express';
import {Pet, pets} from '../data/pet.js'
import { PetQueryParams, ResponseResult, Status } from '../data/params.js';

export const getPets = (
    req: Request<{}, unknown, {}, PetQueryParams>, 
    res: Response<{status:string, message: Pet[]}>
): void => {
    const {species, adopted} = req.query

    let filteredPets: Pet[] = pets

    if(species){
        filteredPets = pets.filter(
            (pet:Pet): boolean => pet.species.toLowerCase() === species.toLowerCase()
        )
    }

    if(adopted){
        filteredPets = pets.filter(
            (pet:Pet): boolean => pet.adopted === JSON.parse(adopted)
        )
    }

    res.json({
        "status":"success",
        "message": filteredPets
    })
}


export const getPetById = (
    req: Request<{id:string}>, 
    res: Response<ResponseResult>
): void => {
    const {id} = req.params;
    const pet: Pet|undefined = pets.find( (pet: Pet):boolean => id === pet.id.toString());

    if(pet){
        res.json({
            "status":Status.SUCCESS,
            "message": pet
        })
    }else{
        res.status(404).json(
            {
                "status":Status.SUCCESS,
                "message":"No pet found."
        })
    }
}