export async function getLatestWorks(domain?: string, key?: string) {
  if (!domain && !key) return [];
  if (!domain || !/^[a-z0-9-]+$/.test(domain) || !key) {
    throw new Error('Check MICROCMS_SERVICE_DOMAIN and MICROCMS_API_KEY');
  }

  const url = new URL('https://' + domain + '.microcms.io/api/v1/works');
  url.search = 'limit=3&orders=-publishedAt&fields=id,title,summary';
  const response = await fetch(url, {
    headers: { 'X-MICROCMS-API-KEY': key },
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('microCMS works HTTP ' + response.status);
  const { contents, totalCount } = await response.json();
  if (!Array.isArray(contents)) throw new Error('Expected a list from works');
  console.info('[microCMS] Published works: ' + totalCount);
  return contents as { id: string; title: string; summary: string }[];
}
