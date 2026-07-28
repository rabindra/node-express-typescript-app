import express from 'express';
import type {Router} from 'express';
import {getPets, getPetById} from '../controllers/pets.controllers.js'
import { validateNumericId, passAuth } from '../middleware/pets.middleware.js';


export const petRouter:Router = express.Router();

petRouter.get("/", getPets);
petRouter.get("/:id", passAuth, validateNumericId, getPetById);
