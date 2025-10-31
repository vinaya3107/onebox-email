import Imap from 'node-imap';
import { simpleParser } from 'mailparser';

export async function fetchEmailsFromIMAP(): Promise<void> {
  return new Promise((resolve, reject) => {
    // Add a timeout to prevent hanging
    const timeout = setTimeout(() => {
      reject(new Error('IMAP connection timeout - check credentials'));
    }, 10000); // 10 second timeout

    const imap = new Imap({
      user: process.env.IMAP_USER || 'test@example.com',
      password: process.env.IMAP_PASS || 'test_password',
      host: process.env.IMAP_HOST || 'imap.gmail.com',
      port: Number(process.env.IMAP_PORT) || 993,
      tls: true,
    });

    imap.once('ready', function () {
      clearTimeout(timeout);
      console.log('✅ IMAP connected');
      
      const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      imap.openBox('INBOX', false, function (err, box) {
        if (err) {
          imap.end();
          return reject(err);
        }
        imap.search(['ALL', ['SINCE', since]], function (err, results) {
          if (err) {
            imap.end();
            return reject(err);
          }
          if (!results || results.length === 0) {
            console.log('No emails found');
            imap.end();
            return resolve();
          }
          console.log(`Found ${results.length} emails`);
          imap.end();
          resolve();
        });
      });
    });

    imap.once('error', function (err) {
      clearTimeout(timeout);
      console.error('❌ IMAP error:', err);
      reject(err);
    });

    imap.once('end', function () {
      clearTimeout(timeout);
    });

    imap.connect();
  });
}
