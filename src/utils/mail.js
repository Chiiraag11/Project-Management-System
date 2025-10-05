//we are just generating the email template here
import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendemail = async(options) => {
    const mailgenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "http://taskmanagerlink.com",
        }
    });

    const emailtextual = mailgenerator.generatePlaintext(options.Mailgen);
     const emailhtml = mailgenerator.generatePlaintext(options.Mailgen);

    const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
        user: process.env.MAILTRAP_SMTP_USER,
        pass: process.env.MAILTRAP_SMTP_PASS
    }
});

const mail = {
    from: "mail.taskmanager@example.com",
    to: options.email,
    subject: options.subject,
    text: emailtextual,
    html: emailhtml,
};

try {
    await transporter.sendMail(mail);
} catch (error) {
    console.error("Error sending email", error);
}
}

const emailverificationmailgen = (username, verificationurl) => {
    return {
        body: {
            name: username,
            intro: 'Welcome to Project Management App! We\'re very excited to have you on board.',  
            action: {
                instructions: 'To get started with our app, please click here:',
                button: {
                    text: 'Verify Email',
                    link: verificationurl,
                    color: "#22BC66",
                }
            },
            outro: 'Need help, or have questions? Just reply to this email, we would love to help.'
        }
    }
}

const forgetPasswordmailgen = (username, passwordreseturl) => {
    return {
        body: {
            name: username,
            intro: 'We got a request to reset your password.',  
            action: {
                instructions: 'To reset your password, please click here:',
                button: {
                    text: 'Reset Password',
                    link: passwordreseturl,
                    color: "#22BC66",
                }
            },
            outro: 'If you did not request a password reset, please ignore this email or reply to let us know. This password reset link is only valid for the next 20 minutes.'
        }
    }
}

export { emailverificationmailgen, forgetPasswordmailgen, sendemail};