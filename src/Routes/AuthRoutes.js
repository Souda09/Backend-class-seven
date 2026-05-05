
import express from 'express';
import { adduser, allUsers, deleteUser, getUser, loginUser, updateUser } 
from "../controller/AuthControllers.js";

const authroute = express.Router()


authroute.post('/user', adduser)
authroute.post('/login', loginUser)
authroute.get('/getuser', allUsers)
authroute.get('/user/:id', getUser)
authroute.put('/user/:id ', updateUser)
authroute.delete('/user/:id', deleteUser)


// authroute.getUser('/user', addUser)  

export default authroute