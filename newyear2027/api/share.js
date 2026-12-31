// 카톡 미리보기에 보내는 사람이 고정으로 나오도록 og:title을 만들고 카드로 연결합니다.
// 다른 사람이 주소에 다른 이름을 넣어도 바뀌지 않습니다.
const SENDER = '살아나는 교회 신현성목사 문설이 사모';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
module.exports = (req, res) => {
  const title = '2027년 새해카드 · 살아나는 교회 신현성목사 문설이사모';
  const desc = SENDER + '님이 보낸 새해편지 · 보라 내가 새 일을 행하리니 (이사야 43:19)';
  const target = '/';
  const html = '<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">'
    + '<title>' + esc(title) + '</title>'
    + '<meta property="og:type" content="website">'
    + '<meta property="og:title" content="' + esc(title) + '">'
    + '<meta property="og:description" content="' + esc(desc) + '">'
    + '<meta property="og:image" content="https://revive-newyear-2027.vercel.app/api/og?v=2">'
    + '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
    + '<meta name="twitter:card" content="summary_large_image">'
    + '<meta http-equiv="refresh" content="0;url=' + esc(target) + '">'
    + '</head><body><script>location.replace(' + JSON.stringify(target) + ');</' + 'script>'
    + '<a href="' + esc(target) + '">새해 카드 열기</a></body></html>';
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','public, max-age=300');
  res.status(200).send(html);
};
