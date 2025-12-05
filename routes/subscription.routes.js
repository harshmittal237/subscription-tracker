import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import { createSubscription, getSubscriptionById, getSubscriptions, getUserSubscriptions } from "../controllers/subscription.controller.js";

const subscriptionRouter = Router()

subscriptionRouter.get('/', authMiddleware, getSubscriptions)
subscriptionRouter.get('/:id', authMiddleware, getSubscriptionById)
subscriptionRouter.post('/', authMiddleware, createSubscription)
subscriptionRouter.put('/:id', (req, res) => { res.send({ title: 'UPDATES a subscription'}) })
subscriptionRouter.delete('/:id', (req, res) => { res.send({ title: 'DELETES a subscription'}) })
subscriptionRouter.get('/user/:userId', authMiddleware, getUserSubscriptions)
subscriptionRouter.get('/upcoming-renewals', (req, res) => { res.send({ title: 'GETS subscriptions with upcoming renewals'}) })

export default subscriptionRouter