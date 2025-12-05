import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/env.js'
import User from '../models/user.model.js'

const authMiddleware = async (req, res, next) => {
    try {
        let token
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1]
        }
        // res.status(401).json({ message: 'No authorisation header present' })
        if (!token) {
            const error = new Error('No Authorization header present')
            error.statusCode = 401
            throw error
        }
        const decoded = jwt.verify(token, JWT_SECRET)
        // Video uses decoded.userId. Check by running API
        const user = await User.findById(decoded.id)

        if (!user) {
            const error = new Error('User not found')
            error.statusCode = 404
            throw error
        }
        req.user = user
        next()
    } catch (error) {
        // res.status(401).json({ message: 'Unauthorized', error: error.message })
        next(error)
    }
}

export default authMiddleware