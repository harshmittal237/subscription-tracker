import { Router } from 'express'
import { register, login } from '../controllers/auth.controller.js'

const authRouter = Router()

// Example route for user login
authRouter.post('/sign-up', register)
authRouter.post('/sign-in', login)
authRouter.post('/sign-out', (req, res) => { res.send({ title: 'User sign-out' }) })

export default authRouter