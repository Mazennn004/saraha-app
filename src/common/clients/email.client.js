import nodemailer from "nodemailer";
import emailConfig from "../../config/email.config.js";

const transporter = nodemailer.createTransport(emailConfig);

export const checkSMTPConnetion = async () => {
  try {
    await transporter.verify();
    console.log("Server is ready to take our messages");
  } catch (err) {
    console.error("Verification failed", err);
  }
};
export default transporter;
