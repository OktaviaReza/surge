// Baidu Netdisk cleanup: strip promo/card fields from config & membership responses.
(() => {
  try {
    const url = $request.url || '';
    const body = $response.body || '';
    if (!body) { $done({}); return; }
    const j = JSON.parse(body);
    const bad = /(game|banner|coupon|welfare|activity|inspiration|recall|memorycard|kingkong|feedcard|adcard|promo|marketing)/i;
    const walk = (o) => {
      if (Array.isArray(o)) {
        for (let i = o.length - 1; i >= 0; i--) {
          const v = o[i];
          if (v && typeof v === 'object') {
            const t = JSON.stringify(v).slice(0, 400);
            if (/(游戏中心|SVIP10|回忆|灵感|猜你爱玩|热门推荐|寻道)/.test(t) && !/最近|文件/.test(t)) { o.splice(i, 1); continue; }
            walk(v);
          }
        }
      } else if (o && typeof o === 'object') {
        for (const k of Object.keys(o)) {
          if (bad.test(k)) { delete o[k]; continue; }
          walk(o[k]);
        }
      }
    };
    walk(j);
    $done({ body: JSON.stringify(j) });
  } catch (e) { $done({}); }
})();
