import nodemailer from "nodemailer";
import { EMAIL_ID, EMAIL_PASSWORD } from "./serverConfig.js";

/** Nodemailer transporter instance for sending emails via Gmail */
export const sender = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: EMAIL_ID,
    pass: EMAIL_PASSWORD,
  },
});
