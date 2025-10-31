import { Client } from '@elastic/elasticsearch';
const es = new Client({ node: process.env.ELASTICSEARCH_HOST! });

export async function indexEmail(email: any) {
  await es.index({
    index: 'emails',
    document: {
      subject: email.subject,
      from: email.from?.value[0].address,
      date: email.date,
      folder: email.folder,
      account: email.account,
      body: email.text,
    },
  });
}
