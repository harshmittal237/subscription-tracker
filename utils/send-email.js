import { emailTemplates } from "./email-template.js"
import transporter from "../config/nodemailer.js"
import { EMAIL_USER } from "../config/env.js";
import dayjs from "dayjs";

export const sendReminderEmail = async ({ to, type, subscription }) => {
    if (!to || !type) throw new Error('Missing required parameters')

    const template = emailTemplates.find((t) => t.label === type)

    if (!template) throw new Error('Invalid email template type')
    
    const mailInfo = {
        userName: subscription.user.name,
        subscriptionName: subscription.name,
        renewalDate: dayjs(subscription.renewalDate).format('MMM D, YYYY'),
        planName: subscription.name,
        price: `${subscription.currency} ${subscription.price} per ${subscription.frequency}`,
        paymentMethod: subscription.paymentMethod,
        accountSettingsLink: `https://yourapp.com/users/settings`,
        supportLink: `https://yourapp.com/support`,
    }

    const subject = template.generateSubject(mailInfo)
    const body = template.generateBody(mailInfo)

    const mailOptions = {
        from: EMAIL_USER,
        to,
        subject,
        html: body
    }

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) console.log('Error sending email:', error)
        else console.log('Email sent:', info.response)
    })
}
