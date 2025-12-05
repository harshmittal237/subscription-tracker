import { SERVER_URL } from '../config/env.js';
import workflowClient from '../config/upstash.js';
import Subscription from '../models/subscription.model.js';

export const getSubscriptions = async (req, res, next) => {
    try {
        const subscriptions = await Subscription.find();
        res.status(200).json({
            success: true,
            data: subscriptions
        });
    } catch (error) {
        next(error)
    }
}

export const getSubscriptionById = async (req, res, next) => {
    try {
        const subscription = await Subscription.findById(req.params.id);
        if (!subscription) {
            return res.status(404).json({ message: "Subscription not found" });
        }
        res.status(200).json({
            success: true,
            data: subscription
        });
    } catch (error) {
        next(error)
    }
}

export const createSubscription = async (req, res, next) => {
    try {
        const newSubscription = await Subscription.create({
            ...req.body,
            user: req.user._id
        })

        await workflowClient.trigger({
            url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
            body: {
                subscriptionId: newSubscription.id
            },
            headers: {
                'Content-Type': 'application/json'
            },
            retries: 0
        })

        res.status(201).json({
            success: true,
            data: newSubscription
        });
    } catch (error) {
        next(error)
    }
}

export const getUserSubscriptions = async (req, res, next) => {
    try {
        if (req.user.id !== req.params.userId) {
            const error = new Error("Forbidden: You can only access your own subscriptions");
            error.status = 403
            throw error
        }
        const userSubscriptions = await Subscription.find({ user: req.params.userId })
        res.status(200).json({ 
            success: true, 
            data: userSubscriptions
        })

    } catch (error) {
        next(error)
    }
}