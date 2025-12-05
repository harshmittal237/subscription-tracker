import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { serve } = require('@upstash/workflow/express')
import dayjs from 'dayjs';
import Subscription from '../models/subscription.model.js';
import { sendReminderEmail } from '../utils/send-email.js';

const REMINDERS = [7, 3, 1]; // days before renewal

export const sendReminders = serve(async (context) => {
    const { subscriptionId } = context.requestPayload
    const subscription = await fetchSubscription(context, subscriptionId)

    if (!subscription || subscription.status !== 'active') return;

    const renewalDate = dayjs(subscription.renewalDate).startOf('day');
    const today = dayjs().startOf('day');

    if (renewalDate.isBefore(today)) {
        console.log(`Subscription ${subscription._id} renewal date has passed. Exiting workflow.`)
        return
    }

    for (const daysBefore of REMINDERS) {
        const reminderDate = renewalDate.subtract(daysBefore, 'day')
        console.log(`Days before: ${daysBefore}, Reminder Date: ${reminderDate}, Today: ${today}`)
        console.log(`Reminder Date is same as Today: ${reminderDate.isSame(today)}`)
        if (reminderDate.isAfter(today)) {
            await sleepUntilReminder(context, `${daysBefore} days before reminder`, reminderDate)
        }
        if (reminderDate.isSame(today)) {
            await triggerReminder(context, `${daysBefore} days before reminder`, subscription)
        }
    }
})

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription', async () => {
        return await Subscription.findById(subscriptionId).populate('user', 'name email')
    })
}

const sleepUntilReminder = async (context, label, reminderDate) => {
    console.log(`Sleeping until ${reminderDate.format('YYYY-MM-DD')} for ${label}`)
    await context.sleepUntil(label, reminderDate.toDate())
}

const triggerReminder = async (context, label, subscription) => {
    return await context.run(label, async () => {
        console.log(`Triggering ${label} reminder`)
        await sendReminderEmail({
            to: subscription.user.email,
            type: label,
            subscription
        })
    })
}