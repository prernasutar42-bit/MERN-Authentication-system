import 'dotenv/config';
import nodemailer from 'nodemailer';

const {SMTP_USER , SMTP_PASS} = process.env;



const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure:false,
    requireTLS:true,
    auth:{
        user:SMTP_USER,
        pass:SMTP_PASS,

    },
});

export default transporter;