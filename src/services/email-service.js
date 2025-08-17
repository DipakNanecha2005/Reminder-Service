import { sender } from "../config/emailConfig.js";
import { Log } from "../utils/Log.js";

/**
 * Sends a basic email
 * @param {string} from - The mail address of the sender.
 * @param {string} to - The recipient's email address.
 * @param {string} subject - The subject of the email.
 * @param {string} mailBody - The main content/body of the email
 */
export const sendBasicEmail = async (from, to, subject, mailBody) => {
  try {
    const response = await sender.sendMail({
      from,
      to,
      subject,
      text: mailBody,
    });
    Log.info(response);
  } catch (error) {
    Log.error(error);
  }
};
