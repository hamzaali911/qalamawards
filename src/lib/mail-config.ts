/**
 * Mail settings for sending entries to the awards office. They are read from the environment
 * (set in the Vercel project, never in the repository). Without them the submission form keeps
 * working: it prepares an email for the entrant to send instead.
 */
const env = (name: string): string =>
  String((typeof process !== 'undefined' ? process.env[name] : undefined) ?? import.meta.env[name] ?? '').trim();

export interface MailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  /** The address entries are sent from: the mailbox itself unless ENTRY_MAIL_FROM says otherwise. */
  from: string;
}

export const mailConfig = (): MailConfig | null => {
  const host = env('SMTP_HOST');
  const user = env('SMTP_USER');
  const pass = env('SMTP_PASS');
  if (!host || !user || !pass) return null;
  const port = Number(env('SMTP_PORT')) || 465;
  // Port 465 speaks TLS from the first byte; 587 and others upgrade with STARTTLS.
  const secure = env('SMTP_SECURE') ? env('SMTP_SECURE') === 'true' : port === 465;
  const from = env('ENTRY_MAIL_FROM') || (user.includes('@') ? user : '');
  if (!from) return null;
  return { host, port, secure, user, pass, from };
};

/** Where entries are delivered. Defaults to the address shown on the site. */
export const entryRecipient = (fallback: string) => env('ENTRY_MAIL_TO') || fallback;

/** The address the form posts to, or '' when entries cannot be sent from the server. */
export const entryEndpoint = () => (mailConfig() ? '/api/entry' : '');
