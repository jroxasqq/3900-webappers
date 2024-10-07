'use server'

const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: "Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: 'catalyst.tutorials.unsw@gmail.com',
    pass: 'plodntixonixdegq'
  },
});

const sendEmail = (email: string, code: string) => {
  const mailOptions = {
    from: 'catalyst.tutorials.unsw@gmail.com',
    to: email,
    subject: 'Catalyst registeration 6-digit code',
    text: `Your code is ${code}`,
  };

  transporter.sendMail(mailOptions, (error: Error, info: { response: any; }) => {
    if (error) {
      console.error(error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
}

export default sendEmail;