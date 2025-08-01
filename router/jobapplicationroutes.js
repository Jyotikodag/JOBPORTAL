import express from 'express'

const router=express.Router();
import {applyjob, getapplicationsoflogineduser,updateapplication,deleteapplication} from '../controller/jobapplicationcontroller.js';


router.post('/apply/:jobid/:userid',applyjob);
router.get('/apply/:userid',getapplicationsoflogineduser);
router.put('/application/:id',updateapplication);
router.delete('/application/:id',deleteapplication);


export default router