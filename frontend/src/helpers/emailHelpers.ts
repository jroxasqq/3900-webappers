"use server";

import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

const transporter = nodemailer.createTransport({
  service: "Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: "catalyst.tutorials.unsw@gmail.com",
    pass: "plodntixonixdegq",
  },
});

/**
 * Sends an email to the given email with a registration code
 *
 * @param email - the email of the receiver
 * @param code - registration code
 */
export const sendEmail = (email: string, code: string) => {
  const mailOptions = {
    from: "catalyst.tutorials.unsw@gmail.com",
    to: email,
    subject: "Catalyst registeration 6-digit code",
    text: `Your code is ${code}`,
  };

  transporter.sendMail(
    mailOptions,
    (error: Error | null, info: SMTPTransport.SentMessageInfo) => {
      if (error) {
        console.error(error);
      } else {
        console.log("Email sent:", info.response);
      }
    }
  );
};
