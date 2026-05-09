import { Router } from "express";
import express from 'express'
import *as addresses from '../services/addressServices.js'
import { auth } from "../middleware/auth.middleware.js";



const router = Router()


router.post('/',auth(),addresses.addAddress)
router.delete('/:addressId',auth(),addresses.removeAddress)
router.get('/:id',auth(),addresses.getAllAddresses)






export default router