export async function searchEmailsInElasticsearch(params: {
  query?: string;
  folder?: string;
  account?: string;
}) {
  console.log('Elasticsearch search:', params);
  return [{ id: 1, subject: 'Test email', folder: params.folder || 'INBOX' }];
}
