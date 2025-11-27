export async function searchJobs({ q, remote, level, location, engine = 'primary' }) {
  const key = process.env.REACT_APP_GOOGLE_CSE_KEY;
  const cx = engine === 'secondary'
    ? process.env.REACT_APP_GOOGLE_CSE2_CX
    : process.env.REACT_APP_GOOGLE_CSE_CX;

  const filters = [q];
  if (remote) filters.push('remote');
  if (level) filters.push(level);
  if (location) filters.push(location);
  const query = encodeURIComponent(filters.filter(Boolean).join(' '));

  const url = `https://www.googleapis.com/customsearch/v1?key=${key}&cx=${cx}&q=${query}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('CSE request failed');
  const data = await res.json();

  return (data.items || []).map((it) => ({
    id: it.cacheId || it.link,
    title: it.title,
    link: it.link,
    snippet: it.snippet,
    source: (() => { try { return new URL(it.link).hostname; } catch { return 'source'; } })(),
  }));
}