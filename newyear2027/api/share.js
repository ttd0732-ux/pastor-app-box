// 카톡 미리보기에 보내는 사람 이름이 나오도록 og:title을 동적으로 만들고 카드로 연결합니다.
const DEFAULT_SENDER = '살아나는 교회 신현성 목사, 문설이 사모';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
module.exports = (req, res) => {
  const u = new URL(req.url, 'https://revive-newyear-2027.vercel.app');
  let name = (u.searchParams.get('from') || '').replace(/[\u0000-\u001f\u007f]+/g,' ').trim();
  name = Array.from(name).slice(0,34).join('') || DEFAULT_SENDER;
  const title = name + '님이 보낸 새해편지';
  const desc = '2027 새해 축복 카드 · 보라 내가 새 일을 행하리니 (이사야 43:19)';
  const params = new URLSearchParams();
  for (const k of ['from','msg','text','z']) { const v=u.searchParams.get(k); if(v) params.set(k,v); }
  if(!params.get('from')) params.set('from', name);
  const target = '/?' + params.toString();
  const html = '<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">'
    + '<title>' + esc(title) + '</title>'
    + '<meta property="og:type" content="website">'
    + '<meta property="og:title" content="' + esc(title) + '">'
    + '<meta property="og:description" content="' + esc(desc) + '">'
    + '<meta property="og:image" content="https://revive-newyear-2027.vercel.app/api/og">'
    + '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
    + '<meta name="twitter:card" content="summary_large_image">'
    + '<meta http-equiv="refresh" content="0;url=' + esc(target) + '">'
    + '</head><body><script>location.replace(' + JSON.stringify(target) + ');</' + 'script>'
    + '<a href="' + esc(target) + '">새해 카드 열기</a></body></html>';
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','public, max-age=300');
  res.status(200).send(html);
};
