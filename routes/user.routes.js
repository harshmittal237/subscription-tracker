import { Router } from "express";
import { getUserById, getUsers } from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const userRouter = Router()

userRouter.get('/', authMiddleware, getUsers)
userRouter.get('/:id', authMiddleware, getUserById)
userRouter.post('/', authMiddleware, (req, res) => { res.send({ title: 'CREATES a new user' }) })
userRouter.put('/:id', authMiddleware, (req, res) => { res.send({ title: 'UPDATES a user' }) })
userRouter.delete('/:id', authMiddleware, (req, res) => { res.send({ title: 'DELETES a user' }) })

export default userRouter