import nodemailer from 'nodemailer';
import { mailConfig } from './mail-config';

interface Message {
  to: string | { name: string; address: string };
  subject: string;
  text: string;
  /** Who a "Reply" goes to, when that is not the sending mailbox. */
  replyTo?: string | { name: string; address: string };
  /** The name shown as the sender. */
  fromName: string;
}

/** Opens the configured mailbox. One connection carries every email of a request. */
export const openMailbox = () => {
  const cfg = mailConfig();
  if (!cfg) throw new Error('mail is not configured');
  const transport = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
    pool: true,
    maxConnections: 1,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  return {
    /** Sends one plain-text email. Throws if the mail server does not accept it. */
    send: ({ to, subject, text, replyTo, fromName }: Message) =>
      transport.sendMail({ from: { name: fromName, address: cfg.from }, to, subject, text, replyTo }),
    close: () => transport.close(),
  };
};
