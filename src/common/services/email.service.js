import { EventEmitter } from "node:events";
import transporter from "../clients/email.client.js";
import { generateEmailTemplate } from "../utils/emailTemplate.js";
import envConfig from "../../config/env.config.js";

export const emailEvents=new EventEmitter();

export const sendEmail = async ({ to, subject, body, attachments = [] }) => {
  const template = generateEmailTemplate(body);
  const info = await transporter.sendMail({
    from:`Saraha App <${envConfig.email.user}>`,
    to,
    subject,
    html: template,
    attachments,
  });
  return info;
};

emailEvents.on("sendEmail",({ to, subject, body, attachments = [] })=>{
  sendEmail({ to, subject, body, attachments  });
});


