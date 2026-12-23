const escapePrivate=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function privateTickets(request,env){
  const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'"};
  const page=body=>`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>完整機票資訊｜廈門慢遊記</title><link rel="stylesheet" href="/style.css"></head><body><main class="wrap tickets-section"><a href="/#tickets">← 返回旅遊手冊</a><div class="heading"><div><p class="eyebrow dark">PRIVATE FLIGHT DETAILS</p><h2>完整機票資訊</h2></div></div>${body}</main></body></html>`;
  const userId=request.headers.get('oai-authenticated-user-id');
  const email=request.headers.get('oai-authenticated-user-email');
  if(!userId||!email)return new Response(page('<p>請使用網站擁有者的 ChatGPT 帳號登入。</p><p><a class="primary" href="/signin-with-chatgpt?return_to=%2Ftickets-private" target="_top">登入後查看完整機票資訊</a></p>'),{status:401,headers});
  if(!env.TICKET_OWNER_EMAIL||email.trim().toLowerCase()!==env.TICKET_OWNER_EMAIL.trim().toLowerCase())return new Response(page('<p>此帳號沒有查看完整機票資訊的權限。</p><p><a href="/signout-with-chatgpt?return_to=%2Ftickets-private">切換帳號</a></p>'),{status:403,headers});
  if(!env.PRIVATE_TICKETS)return new Response(page('<p>機票資料暫時無法讀取，請稍後再試。</p>'),{status:503,headers});
  let tickets;try{tickets=JSON.parse(env.PRIVATE_TICKETS);if(!Array.isArray(tickets))throw Error();}catch{return new Response(page('<p>機票資料暫時無法讀取，請稍後再試。</p>'),{status:503,headers});}
  const cards=tickets.map(t=>`<article class="flight-ticket"><h3>${escapePrivate(t.name)}</h3><p><b>訂位代號</b> ${escapePrivate(t.booking)}</p><p><b>去程 AE-301</b> ${escapePrivate(t.outbound)}</p><p><b>回程 AE-310</b> ${escapePrivate(t.inbound)}</p></article>`).join('');
  return new Response(page(`<p>只有網站擁有者登入後可以查看。</p><div class="flight-ticket-grid">${cards}</div>`),{status:200,headers});
}
