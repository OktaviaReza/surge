// Diagnostic only: log endpoint path, top-level JSON keys, keyword presence. No values logged.
(() => {
  try {
    const url = $request.url || '';
    const path = url.replace(/^https:\/\/pan\.baidu\.com/, '').split('?')[0];
    const body = $response.body || '';
    let keys = '';
    try {
      const j = JSON.parse(body);
      keys = Object.keys(j).join(',');
      if (j.data && typeof j.data === 'object') keys += ' | data:' + Object.keys(j.data).join(',');
      if (j.result && typeof j.result === 'object') keys += ' | result:' + Object.keys(j.result).join(',');
    } catch (e) {}
    const kw = ['回忆','灵感','游戏中心','SVIP10','寻道','猜你爱玩','热门推荐','inspiration','memory','gamecenter','bchannel']
      .filter(k => body.includes(k)).join(',');
    console.log('[BaiduDiag] ' + path + ' len=' + body.length + ' keys=' + keys + ' kw=' + kw);
  } catch (e) {}
  $done({});
})();
