(() => {
  const K = globalThis.KokoLab210;
  const css = `
.kl210{--kl-ink:#262054;--kl-accent:#5744ce;--kl-paper:#f1f0fe;container-type:inline-size;width:100%;min-width:0;text-align:left;color:var(--kl-ink);font:700 16px/1.45 Nunito,system-ui,sans-serif}
.kl210 *{box-sizing:border-box;min-width:0}
.kl210 [hidden]{display:none!important}
.kl210 :is(button,select,input){margin:0;font:inherit;color:inherit;cursor:pointer;appearance:auto;min-height:44px;max-width:100%}
.kl210 button,.kl210 select,.kl210 input:not([type=range]),.kl210info{border:1px solid #dfddf5;border-radius:15px;padding:9px 14px;background:white;box-shadow:0 3px 0 #30206c0c;font-weight:800;transition:transform .17s,background .2s}
.kl210 button{display:inline-flex;align-items:center;justify-content:center;gap:7px;line-height:1.28}
.kl210 :is(button,select,input):focus-visible,.kl210info:focus-visible{outline:3px solid #fa9a1c;outline-offset:3px}
.kl210 button:active{transform:scale(.97)}
.kl210 button[aria-pressed=true],.kl210 .kl-primary{background:#5744ce;color:white;border-color:#5744ce;box-shadow:0 3px 0 #382991}
.kl210 :is(h2,h3,p,figure){margin:0;color:inherit;letter-spacing:normal}
.kl210 h2,.kl210 h3,.kl210 .kl-title,.kl210 .kl-big{font:600 26px/1.13 Fredoka,Nunito,sans-serif}
.kl210 .kl-row{display:flex;gap:9px;flex-wrap:wrap;align-items:center}
.kl210 .kl-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:32px;background:radial-gradient(ellipse at 80% 92%,#7963eb,transparent 54%),linear-gradient(117deg,#261e66,#4735b0);color:white;padding:33px 5%;min-height:183px;display:grid;align-content:center;box-shadow:inset 0 -6px #19125932}
.kl210 .kl-hero:before,.kl210 .kl-hero:after{content:"";position:absolute;z-index:-1;right:-65px;top:14%;width:49%;height:79%;border:2px solid #ffffff38;border-radius:50%;transform:rotate(-19deg)}
.kl210 .kl-hero:after{transform:rotate(21deg)}
.kl210 .kl-hero h2{font-size:clamp(28px,5cqw,54px);color:white;max-width:69%;text-wrap:balance}
.kl210 .kl-hero p{color:#eae8ff;font-size:clamp(15px,2.2cqw,19px);max-width:66%;margin-top:8px}
.kl210 .kl-hero img{position:absolute;right:5%;bottom:-5%;height:108%;width:31%;object-fit:contain;filter:drop-shadow(0 8px 6px #17134a45);animation:klBob 4s ease-in-out infinite}
.kl210 .kl-hero svg{position:absolute;right:0;width:45%;height:100%;pointer-events:none}
.kl210 .kl-find{margin:20px 0 14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.kl210 .kl-find label{flex:1 1 230px;position:relative}
.kl210 .kl-find svg{position:absolute;left:15px;top:13px}
.kl210 .kl-find input{width:100%;padding:13px 18px 13px 48px!important;cursor:text}
.kl210 .kl-level{flex:auto;display:flex;gap:5px;padding:5px;border-radius:19px;background:#e5e2fa}
.kl210 .kl-level button{flex:auto;border:0;background:transparent;box-shadow:none;font-size:15px;padding:8px 5px}
.kl210 .kl-level button[aria-pressed=true]{background:#5744ce;box-shadow:0 3px 0 #382991}
.kl210 .kl-filter button{font-size:14px;padding:7px 13px}
.kl210 .kl-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:23px 0 15px}
.kl210 .kl-count{font-size:15px;color:#615987}
.kl210 .kl-grid{display:grid;gap:19px;grid-template-columns:repeat(auto-fill,minmax(min(222px,100%),1fr))}
.kl210 .kl-card{position:relative;display:grid;background:white;border-radius:24px;box-shadow:0 5px 0 #dcdaf5,0 8px 24px #382a7a0b}
.kl210 .kl-card .kl-link{display:flex;flex-direction:column;gap:0;justify-content:flex-start;text-align:left;align-items:stretch;width:100%;padding:7px 7px 19px;overflow:hidden;border-radius:24px;border:1px solid #e1dff6}
.kl210 .kl-card .kl-fav{position:absolute;top:13px;right:13px;border-radius:50%;width:44px;height:44px;background:#fffefaed;color:#695cb0;padding:0}
.kl210 .kl-fav[aria-pressed=true]{color:#df285d;background:white;border-color:#ffc3d1;box-shadow:0 3px 0 #efdde3}
.kl210 .kl-fav[aria-pressed=true] svg{fill:currentColor}
.kl210 .kl-card figure{border-radius:18px;overflow:hidden;background:#ebeaff}
.kl210 canvas{display:block;aspect-ratio:5/3;width:100%;height:auto;max-width:100%;transition:transform .28s}
.kl210 .kl-title{font-size:21px;margin:7px 10px 5px}
.kl210 .kl-desc{font-size:15px;line-height:1.4;color:#625f82;margin:0 10px;font-weight:700}
.kl210 .kl-cat{font-size:13px;color:#5945bf;margin:14px 10px 0;font-weight:900}
.kl210 .kl-progress{margin:13px 10px 0;color:#207360;font-size:14px}
.kl210 .kl-split{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(260px,1fr);gap:18px;align-items:start}
.kl210 .kl-visual,.kl210 .kl-controls{background:white;padding:14px;border-radius:24px;border:1px solid #dfdef0;box-shadow:0 5px 0 #dedcf5}
.kl210 .kl-controls{display:grid;gap:16px;padding:20px}
.kl210 .kl-controls label[data-field=experiment]{grid-row:2}
@container (min-width:711px){.kl210 .kl-visual:not(.kl-full){position:sticky;top:14px}}
@container (min-width:311px) and (max-width:710px){
.kl210 .kl-controls{grid-template-columns:repeat(2,minmax(0,1fr))}
.kl210 .kl-controls :is(h3,.kl-row,label:has(select),label:has(.kl-digital)){grid-column:1/-1}
}
.kl210 .kl-hint[data-ok=no] img{animation:klBob 4.4s ease-in-out infinite}
.kl210 .kl-controls .kl-row{margin-top:4px}
.kl210 .kl-controls input[type=time]{font-size:20px}
.kl210 .kl-controls [data-field=experiment] select{background:#e8e5ff}
.kl210 .kl-controls label{display:grid;gap:5px;font-size:15px}
.kl210 .kl-controls select{width:100%;background:#f6f5ff}
.kl210 .kl-controls label>span{display:flex;justify-content:space-between;align-items:center;gap:5px}
.kl210 .kl-controls output{font:600 18px Fredoka,Nunito,sans-serif;color:#4431bb;background:var(--kl-paper);padding:4px 10px;border-radius:9px}
.kl210 input[type=range]{width:100%;padding:0;accent-color:var(--kl-accent);min-height:32px;touch-action:pan-y}
.kl210 .kl-stage{position:relative;border-radius:17px;overflow:hidden}
.kl210 .kl-stage canvas{touch-action:pan-y}
.kl210 .kl-stage .kl-touch{touch-action:none;cursor:grab}
.kl210 .kl-tools{margin-top:12px;gap:7px}
.kl210 .kl-time + .kl-tools,.kl210 .kl-alternatives summary + .kl-tools:has([data-act=next]){display:grid;grid-template-columns:repeat(4,1fr)}
.kl210 .kl-time + .kl-tools button:nth-child(-n+2),.kl210 .kl-alternatives .kl-tools:has([data-act=next]) button:nth-child(-n+2){grid-column:span 2}
.kl210 .kl-tools button,.kl210 .kl-bar button{font-size:14px;padding:8px 11px}
.kl210 .kl-bar{margin:14px 0 6px;justify-content:space-between}
.kl210 .kl-hint{margin-top:14px;display:flex;align-items:center;gap:10px;font-size:15px;color:#4b437d;background:#f2f0ff;border-radius:16px;padding:9px 14px}
.kl210 .kl-hint img{height:55px;width:55px;object-fit:contain;flex-shrink:0}
.kl210 .kl-hint[data-ok=yes]{background:#dcf8e9;color:#10694f}
.kl210 .kl-hint[data-ok=yes] img{animation:klJump .48s ease-out 2}
.kl210 .kl-time{font:600 34px Fredoka,Nunito,sans-serif;text-align:center;margin:12px 0 4px;font-variant-numeric:tabular-nums}
.kl210 .kl-full{position:fixed;inset:0;z-index:2147483600;overflow:auto;background:#f3f4ff;padding:16px max(12px,env(safe-area-inset-left));padding-top:max(16px,env(safe-area-inset-top))}
.kl210 .kl-full canvas{max-height:68dvh;width:auto;max-width:100%;margin:auto}
.kl210info{cursor:pointer;color:#4b3e97;min-width:44px;min-height:44px}
.kl210pop{z-index:2147483640;position:fixed;max-width:min(315px,91vw);padding:16px;border-radius:18px;background:#28235e;color:white;box-shadow:0 10px 30px #18114e33;font:700 16px/1.45 Nunito,sans-serif}
.kl210pop strong{display:block;color:#ffdc5e}
.kl210home{transition:transform .22s}
@media(hover:hover) and (prefers-reduced-motion:no-preference){
 .kl210 .kl-card .kl-link:hover,.kl210home:hover{transform:translateY(-4px) scale(1.025)}
 .kl210 .kl-link:hover canvas,.kl210home:hover img{transform:scale(1.1)}
 .kl210 button:not([aria-pressed=true]):hover{border-color:#a697f2}
}
@container (max-width:710px){
 .kl210 .kl-split{grid-template-columns:1fr}
 .kl210 .kl-hero{min-height:152px;padding:21px 5%;border-radius:23px}
 .kl210 .kl-hero img{right:1%;width:35%}
 .kl210 .kl-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
 .kl210 .kl-title{font-size:18px;margin:7px 5px}
 .kl210 .kl-desc,.kl210 .kl-progress{font-size:14px;margin:0 5px}
 .kl210 .kl-cat{font-size:12px;margin:10px 5px 0}
 .kl210 .kl-filter{gap:6px}
 .kl210 .kl-filter button{padding:6px 10px}
 .kl210 .kl-card .kl-fav{top:auto;bottom:calc(100% - 40px);right:1px;transform:scale(.78)}
 .kl210 .kl-heading h3{font-size:21px}
 .kl210 .kl-controls{padding:15px;gap:11px}
 .kl210 .kl-visual{padding:8px}
 .kl210 .kl-hint{font-size:14px}
}
@container (max-width:310px){.kl210 .kl-grid{grid-template-columns:1fr}.kl210 .kl-level{flex-wrap:wrap}}
.kl210 .kl-circuits{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 12px}
.kl210 .kl-circuits button{display:grid;justify-items:center;align-content:center;gap:3px;transition:background .17s,border-color .17s,transform .17s;font-size:15px;padding:7px 2px;line-height:1.2;color:#393572;background:#f3f2ff;box-shadow:none}
.kl210 .kl-circuits button[aria-pressed=true]{background:#5744ce;color:white;border-color:#5143c9}
.kl210 .kl-circuits button[aria-pressed=true] svg{color:#ffdf65}
.kl210 .kl-meterline{display:flex;align-items:stretch;margin:12px 0 6px;gap:4px}
.kl210 .kl-meterline span{flex:1;text-align:center;font-size:clamp(12px,2.7cqw,14px);color:#585482}
.kl210 .kl-meterline span+span{border-left:1px solid #d7d6ed}
.kl210 .kl-meterline strong{display:block;color:#25245b;font:600 clamp(16px,3.5cqw,22px)/1.3 Fredoka,Nunito,sans-serif}
.kl210 .kl-meterline span:nth-child(2) strong{color:#047565}
.kl210 .kl-share{margin:10px 8px 0}
.kl210 .kl-share-labels{display:flex;justify-content:space-between;gap:3px;font-weight:900;font-size:15px;color:#006b67}
.kl210 .kl-share-labels span+span{color:#9d4b12}
.kl210 .kl-track{height:12px;border-radius:10px;overflow:hidden;background:#ffa556;margin-top:4px}
.kl210 .kl-track i{display:block;height:100%;background:#10b8aa;border-right:2px solid white;transition:width .26s ease-out}
.kl210 .kl-traces{font-size:13px;text-align:center;color:#57537b;padding:6px 6px 0}
.kl210.kl-electric .kl-controls label{grid-column:1/-1}
.kl210.kl-electric [data-field="resistance"] input{accent-color:#00897e}
.kl210.kl-electric [data-field="r2"] input{accent-color:#d16b1d}
.kl210 .kl-phys-tabs{display:flex;gap:6px;margin:0 0 10px}
.kl210 .kl-phys-tabs button{flex:1 1 0;padding:9px 5px;font-size:clamp(14px,3cqw,17px);line-height:1.25}
.kl210 .kl-phys-tabs button:last-child{flex-grow:1.35}
.kl210 .kl-blood-key{display:flex;justify-content:space-around;align-items:center;gap:8px;padding:10px 0;flex-wrap:wrap;font-size:14px}
.kl210 .kl-blood-key b{color:#134887}
.kl210 .kl-blood-key b+b{color:#a01c3c}
.kl210 .kl-heart-picker select{width:100%;flex:1 1 100%;font-size:15px}
.kl210 .kl-heart-picker label{flex-wrap:wrap;gap:4px}
.kl210 .kl-roll-bar{display:flex;justify-content:center;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap}
.kl210 .kl-roll-bar button{min-width:36%;background:#4d38bd;color:white}
.kl210 .kl-roll-bar output{font:600 19px Fredoka,Nunito,sans-serif}
.kl210 .kl-photo-state{background:#e0f6f0;color:#104a42;padding:11px;border-radius:14px;margin:10px 0 0}
.kl210 .kl-photo-state[data-stop=true]{background:#ede9fc;color:#302657}
.kl210 .kl-photo-state meter{display:block;width:100%;height:16px;accent-color:#038468}
.kl210 .kl-lesson{padding:16px 6px 0}
.kl210 .kl-lesson strong{display:block;font:600 24px/1.2 Fredoka,Nunito,sans-serif;color:#403398}
.kl210 .kl-lesson p{font:700 16px/1.48 Nunito,sans-serif;margin-top:5px}
.kl210 .kl-alternatives summary{font-size:14px;color:#51438c;cursor:pointer;padding:13px 6px 3px;min-height:44px}
.lb210Shell:has(.lb210ChBox) .kl210 .kl-idea{display:none}
.kl210 .kl-idea{margin:10px 4px 0;padding:8px 12px;border-left:4px solid #f6ba37;background:#fff8e1;color:#6c4619;font-size:15px;border-radius:4px 12px 12px 4px}
.kl210 .kl-found{background:#e5fcf0;color:#17593a;border-color:#1ba66b}
.kl210 .kl-extra label{display:flex;gap:9px;align-items:center;margin:10px 4px 0}
.kl210 .kl-extra select{flex:1;width:100%}
.kl210 .kl-shapes{display:flex;overflow-x:auto;gap:7px;scroll-snap-type:x proximity;padding:10px 0 5px}
.kl210 .kl-shapes button{max-width:98px;flex:0 0 25%;display:block;align-self:stretch;padding:4px 4px 8px;font-size:14px;scroll-snap-align:center}
.kl210 .kl-shapes canvas{width:100%;border-radius:10px}
.kl210 .kl-shapes small{font-weight:900;line-height:1.1;display:block;margin-top:5px}
.kl210 .kl-planets{display:flex;overflow:auto;gap:4px;padding:7px 0 3px;scroll-snap-type:x proximity}
.kl210 .kl-planets button{flex:1 0 72px;display:grid;align-items:end;padding:4px 2px 6px;gap:5px;border:0;box-shadow:none;scroll-snap-align:center;grid-template-rows:38px auto;place-items:center}
.kl210 .kl-planets button span{border-radius:50%;height:var(--d);width:var(--d);background:radial-gradient(circle at 30% 30%,white,var(--p) 37%,#211f50);position:relative}
.kl210 .kl-planets button:nth-child(6) span:after{content:"";width:142%;height:28%;position:absolute;inset:30% -28%;border:2px solid #ffc675;border-radius:50%;transform:rotate(-20deg)}
.kl210 .kl-planets small{font:800 12px Nunito}
@container(max-width:990px){.kl210 .kl-planets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px}
.kl210 .kl-planets button{padding:2px 0;gap:1px;grid-template-rows:34px auto}}
.kl210 .kl-planets button{-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.kl210 .kl-ripple,.kl210 .kl-pop{position:absolute;pointer-events:none;color:#ffbb22;animation:klRipple .46s ease-out forwards;border:3px solid #fff;border-radius:50%;width:32px;height:32px;box-shadow:0 0 0 2px #4934956b}
.kl210 .kl-pop{animation:klWin .94s ease-out forwards;font-size:44px;text-shadow:0 2px 1px #96440e;white-space:nowrap;width:auto;height:auto;border:0;box-shadow:none}
@keyframes klRipple{from{transform:translate(-50%,-50%) scale(.3)}to{transform:translate(-50%,-50%) scale(2);opacity:0}}
@keyframes klWin{0%{transform:translate(-50%,30%) scale(.5)}55%{transform:translate(-50%,-50%) scale(1.3)}100%{transform:translate(-50%,-120%);opacity:0}}
@keyframes klBob{50%{transform:translateY(-5px) rotate(2deg)}}
@keyframes klJump{45%{transform:translateY(-7px) rotate(9deg)}}
@media(prefers-reduced-motion:reduce){.kl210 *,.kl210home{transition:none!important;animation:none!important}}
`;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (n, l, h) => Math.max(l, Math.min(h, n));
  const esc = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const icons = {
    heart: 'M12 21S2 15 2 8a5.5 5.5 0 0 1 10-3A5.5 5.5 0 0 1 22 8c0 7-10 13-10 13Z',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
    reset: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
    expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
    note: 'M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h4',
    compare: 'M3 5h7v14H3zM14 5h7v14h-7z',
  };
  function icon(key) {
    return (
      '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      icons[key] +
      '"/></svg>'
    );
  }
  function install() {
    if (document.getElementById('kl210-style')) return;
    const style = document.createElement('style');
    style.id = 'kl210-style';
    style.textContent = css;
    document.head.append(style);
  }
  const instances = new WeakMap();
  function start(host, o) {
    install();
    instances.get(host)?.destroy();
    const el = document.createElement('section');
    el.className = 'kl210';
    host.replaceChildren(el);
    const ctrl = new AbortController(),
      on = (node, type, fn) => node.addEventListener(type, fn, { signal: ctrl.signal });
    const asset = o.asset || ((file) => 'assets/' + file);
    const end = () => {
      ctrl.abort();
      el.remove();
      instances.delete(host);
    };
    return { el, asset, on, end, $: (q) => el.querySelector(q), all: (q) => [...el.querySelectorAll(q)] };
  }
  K.home = (button, title, description) => {
    install();
    button.classList.add('kl210home');
    const info = document.createElement('button'),
      pop = document.createElement('div'),
      head = document.createElement('strong');
    head.textContent = title;
    pop.append(head, document.createTextNode(description));
    pop.className = 'kl210pop';
    pop.hidden = true;
    info.type = 'button';
    info.textContent = 'ⓘ';
    info.className = 'kl210info';
    info.setAttribute('aria-label', 'Info ' + title);
    button.after(info);
    document.body.append(pop);
    const ctrl = new AbortController(),
      on = (e, t, f) => e.addEventListener(t, f, { signal: ctrl.signal });
    function show(visible) {
      pop.hidden = !visible;
      info.setAttribute('aria-expanded', String(visible));
      if (!visible) return;
      const b = button.getBoundingClientRect();
      pop.style.left = clamp(b.left, 8, innerWidth - pop.offsetWidth - 8) + 'px';
      pop.style.top = clamp(b.bottom + 6, 8, innerHeight - pop.offsetHeight - 8) + 'px';
    }
    on(info, 'click', (e) => {
      e.stopPropagation();
      show(pop.hidden);
    });
    on(button, 'pointerenter', (e) => {
      if (e.pointerType === 'mouse') show(true);
    });
    on(button, 'pointerleave', () => show(false));
    on(document, 'pointerdown', (e) => {
      if (e.target !== info) show(false);
    });
    on(window, 'scroll', () => show(false));
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape') show(false);
    });
    return () => {
      ctrl.abort();
      button.classList.remove('kl210home');
      info.remove();
      pop.remove();
    };
  };
  const levels = { all: 'Semua', paud: 'PAUD & TK', sd: 'SD', smp: 'SMP' };
  K.gallery = (host, o = {}) => {
    const { el, asset, on, end, $, all } = start(host, o);
    let level = Object.hasOwn(levels, o.level) ? o.level : 'all',
      category = 'Semua',
      favorites = new Set(o.favorite || []),
      gone = false,
      frame = 0;
    const tabs = (keys, labels) =>
      keys
        .map((k) => '<button type="button" data-key="' + k + '">' + (labels?.[k] || k) + '</button>')
        .join('');
    el.innerHTML =
      '<div class="kl-hero"><svg viewBox="0 0 360 170" aria-hidden="true"><g fill="#ffda54"><path d="M62 29l5 16 14 4-14 5-5 16-5-16-14-5 14-4zM306 107l5 13 13 4-13 4-5 14-4-14-12-4 12-4z"/><circle cx="113" cy="120" r="5"/><circle cx="332" cy="43" r="5"/></g></svg><img alt="Koko Ilmuwan"><h2>Laboratorium Koko</h2><p>Yuk, pilih percobaan pertamamu!</p></div>' +
      '<div class="kl-find"><label>' +
      icon('search') +
      '<input type="search" placeholder="Cari percobaan…" aria-label="Cari percobaan"></label><div class="kl-level">' +
      tabs(Object.keys(levels), levels) +
      '</div></div><div class="kl-row kl-filter">' +
      tabs(['Semua', ...new Set(K.labs.map((l) => l.category)), 'Favorit']) +
      '</div><div class="kl-heading"><h3>Meja percobaan</h3><span class="kl-count" role="status"></span></div><div class="kl-grid"></div>';
    $('.kl-hero img').src = asset('koko-laboratorium.webp');
    if (
      host.id === 'labGallery210Host' &&
      host.parentElement?.querySelector('h1')?.textContent === $('.kl-hero h2').textContent
    )
      $('.kl-hero h2').setAttribute('aria-hidden', 'true');
    const grid = $('.kl-grid'),
      search = $('input'),
      recent = K.labs.find((l) => l.id === o.recent);
    if (recent) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-primary';
      b.textContent = 'Lanjutkan · ' + recent.title;
      $('.kl-find').before(b);
      b.style.marginTop = '14px';
      on(b, 'click', () => o.onOpen?.(recent.id));
    }
    function render() {
      cancelAnimationFrame(frame);
      const q = search.value.toLocaleLowerCase().trim();
      for (const b of all('[data-key]'))
        b.setAttribute(
          'aria-pressed',
          b.dataset.key === (b.parentElement.classList.contains('kl-level') ? level : category),
        );
      const labs = K.labs.filter(
        (l) =>
          (level === 'all' || level === l.level) &&
          (category === 'Semua' ||
            category === l.category ||
            (category === 'Favorit' && favorites.has(l.id))) &&
          [
            l.title,
            l.category,
            l.description,
            l.id,
            ...l.fields.flatMap((f) => [f.label, ...(f.options || [])]),
          ]
            .join(' ')
            .toLowerCase()
            .includes(q),
      );
      $('.kl-count').textContent = labs.length + ' lab';
      grid.innerHTML =
        labs
          .map((l) => {
            const p = o.progress?.[l.id];
            return (
              '<article class="kl-card"><button type="button" class="kl-link" data-open="' +
              l.id +
              '"><figure><canvas aria-hidden="true" width="500" height="300"></canvas></figure><span class="kl-cat">' +
              levels[l.level] +
              '  ·  ' +
              l.category +
              '</span><span class="kl-title">' +
              l.title +
              '</span><span class="kl-desc">' +
              l.description +
              '</span>' +
              (p
                ? '<span class="kl-progress">' +
                  (p.done >= p.total ? '✓ Selesai' : esc(p.done) + '/' + esc(p.total) + ' tantangan') +
                  '</span>'
                : '') +
              '</button><button type="button" class="kl-fav" data-fav="' +
              l.id +
              '" aria-label="Favorit ' +
              l.title +
              '" aria-pressed="' +
              favorites.has(l.id) +
              '">' +
              icon('heart') +
              '</button></article>'
            );
          })
          .join('') || '<p>Belum ada yang cocok. Coba jenjang atau kata lain.</p>';
      all('canvas').forEach((canvas, i) => {
        const lab = labs[i],
          ctx = canvas.getContext('2d');
        function draw() {
          if (!gone && el.contains(canvas)) K.draw(ctx, lab, lab.defaults, 0, asset, draw);
        }
        draw();
        const card = canvas.closest('button');
        card.onmouseenter = () => {
          if (reduced()) return;
          const start = performance.now();
          const loop = (now) => {
            if (gone || !card.matches(':hover')) return;
            const t = (now - start) / 1000;
            K.draw(ctx, lab, lab.defaults, t, asset, draw, { yaw: t - 0.57 });
            frame = requestAnimationFrame(loop);
          };
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(loop);
        };
        card.onmouseleave = () => {
          cancelAnimationFrame(frame);
          draw();
        };
      });
    }
    on(search, 'input', render);
    on(el, 'click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const { key, open, fav } = b.dataset;
      if (open) o.onOpen?.(open);
      if (key) {
        if (b.parentElement.classList.contains('kl-level')) level = key;
        else category = key;
        render();
        b.focus();
      }
      if (fav) {
        if (favorites.has(fav)) favorites.delete(fav);
        else favorites.add(fav);
        b.setAttribute('aria-pressed', favorites.has(fav));
        if (category === 'Favorit') render();
        o.onFavorite?.(fav, favorites.has(fav));
      }
    });
    render();
    const api = {
      destroy() {
        if (!gone) {
          gone = true;
          cancelAnimationFrame(frame);
          end();
        }
      },
    };
    instances.set(host, api);
    return api;
  };
  const pad = (v) => String(v).padStart(2, '0');
  const actions = (a, txt, ico) =>
    '<button type="button" data-act="' + a + '">' + (ico ? icon(ico) : '') + txt + '</button>';
  const moves = [
    'sd-takaran',
    'sd-gravitasi',
    'sd-napas',
    'sd-cerna',
    'sd-air',
    'paud-tanaman',
    'sd-ekosistem',
    'sd-sehat',
    'sd-wujud',
    'smp-peluang',
    'smp-bunyi',
    'sd-jaring',
    'smp-ruang',
    'paud-hitung',
    'sd-pecahan',
  ];
  const changes = [
    'paud-cat',
    'paud-tanaman',
    'paud-bentuk',
    'paud-jam',
    'paud-magnet',
    'sd-surya',
    'sd-ekosistem',
    'sd-air',
    'sd-budaya',
    'sd-sehat',
    'sd-wujud',
    'sd-listrik',
    'smp-jantung',
    'smp-energi',
    'smp-ohm',
    'smp-suhu',
    'smp-asam-basa',
    'smp-peluang',
    'smp-bunyi',
    'sd-napas',
    'sd-cerna',
    'sd-foto',
    'sd-indra',
    'sd-gerhana',
    'sd-magnet',
    'sd-peta',
    'smp-optik',
  ];

  // Optional, unscored observation prompts. These never write to profile or award currency.
  const playbook = {
    'paud-warna': [
      'Geser tiga lampu naik atau turun.',
      'Buat bagian tengah putih.',
      { r: 255, g: 255, b: 255 },
      'Tiga cahaya terang bertemu di tengah!',
    ],
    'paud-cat': [
      'Geser kuas ke arah cat yang kamu suka.',
      'Pakai cat kedua saja.',
      { mix: 100 },
      'Sekarang warna di tengah sama dengan cat kanan.',
    ],
    'paud-bentuk': [
      'Ketuk salah satu keping untuk mengisi kotak.',
      'Pilih keping bulat.',
      { piece: 'Bulat' },
      'Bulat tidak punya sudut.',
    ],
    'paud-timbang': [
      'Ketuk sisi yang ringan atau pindahkan satu apel.',
      'Buat kedua sisi berisi tiga apel.',
      { left: 3, right: 3 },
      'Kedua sisi sama berat!',
    ],
    'paud-jam': [
      'Ketuk jam untuk maju. Ketuk langit untuk berganti siang dan malam.',
      'Temukan pukul delapan pagi.',
      { hour: 8 },
      'Hari masih pagi.',
    ],
    'paud-magnet': [
      'Geser benda mendekati ujung magnet.',
      'Dekatkan klip sampai menempel.',
      { item: 'Klip', distance: 0 },
      'Klip bergerak ke magnet.',
    ],
    'paud-hitung': [
      'Ketuk keranjang untuk menambah apel. Ketuk celah di bawah untuk menambah keranjang.',
      'Bagikan 12 apel ke empat keranjang.',
      { count: 12, groups: 4 },
      'Tiap keranjang berisi tiga apel.',
    ],
    'paud-tanaman': [
      'Ketuk pot untuk maju sehari. Ketuk penyiram atau matahari untuk mengubah kondisinya.',
      'Majukan waktu ke hari ke-30.',
      { day: 30 },
      'Bandingkan hasilnya saat jumlah air berubah.',
    ],
    'sd-magnet': [
      'Ketuk magnet untuk membalik kutub. Geser untuk mengatur jarak.',
      'Hadapkan dua kutub utara.',
      { poles: 'U–U' },
      'Dua kutub sejenis saling menolak.',
    ],
    'sd-jam': [
      'Tarik ujung jarum merah untuk menit dan jarum biru untuk jam.',
      'Tunjukkan pukul 08.30.',
      { hour: 8, minute: 30 },
      'Jarum pendek tepat di antara 8 dan 9.',
    ],
    'sd-listrik': [
      'Tarik ujung kabel merah ke kontak. Ketuk lampu kedua untuk memutusnya. Ketuk baterai untuk ganti rangkaian.',
      'Buat hanya lampu atas yang menyala.',
      { wiring: 'Paralel', power: 'Tutup', bulb: 'Putus' },
      'Cabang atas punya jalur arus sendiri.',
    ],
    'sd-pecahan': [
      'Ketuk potongan kue searah jarum jam dari atas.',
      'Pilih setengah dari enam potong.',
      { parts: 6, taken: 3 },
      'Tiga per enam sama dengan setengah.',
    ],
    'sd-takaran': [
      'Geser permukaan air atau ketuk sendok untuk menambah satu takaran.',
      'Isi air sampai setengah liter.',
      { volume: 500 },
      'Setengah liter sama dengan 500 ml.',
    ],
    'sd-nilai': [
      'Ketuk kolom untuk menambah satu keping. Usap turun untuk mengambilnya.',
      'Susun bilangan 235.',
      { number: 235 },
      'Ada dua ratusan, tiga puluhan, dan lima satuan.',
    ],
    'sd-jaring': [
      'Ketuk bangun untuk membuka atau melipatnya. Geser untuk memutar.',
      'Bentangkan kubus sampai rata.',
      { shape: 'Kubus', fold: 100 },
      'Ada enam persegi yang sama besar.',
    ],
    'sd-gerhana': [
      'Geser Bulan naik atau turun. Ketuk Matahari untuk menukar susunan.',
      'Susun gerhana Bulan dengan ketiga benda segaris.',
      { kind: 'Bulan', offset: 0 },
      'Bumi berada di antara Matahari dan Bulan.',
    ],
    'sd-gravitasi': [
      'Ketuk arena untuk menjatuhkan bola. Geser ke kanan untuk menelusuri waktu.',
      'Amati posisi ketiga bola pada detik kedua dari 10 m.',
      { height: 10, time: 2 },
      'Di Bumi bola sudah mendarat lebih dahulu.',
    ],
    'sd-ekosistem': [
      'Ketuk makhluk hidup dari padi hingga pemangsa.',
      'Pilih hewan setelah burung.',
      { step: 4 },
      'Energi berpindah saat ular memakan burung.',
    ],
    'sd-gizi': [
      'Ketuk bagian piring yang ingin kamu ganti.',
      'Masukkan pisang dan wortel.',
      { fruit: 'Pisang', veg: 'Wortel' },
      'Kamu menemukan kelompok buah dan sayuran.',
    ],
    'sd-indra': [
      'Pilih organ, lalu ketuk gambar besarnya untuk melihat contohnya.',
      'Temukan indra pendengaran.',
      { sense: 'Telinga' },
      'Telinga membantu kita mendengar bunyi.',
    ],
    'sd-sehat': [
      'Ketuk untuk maju. Saat sabun berbusa, usap kedua tangan.',
      'Ikuti langkah sampai tangan kering.',
      { step: 'Keringkan' },
      'Coba ceritakan kembali urutannya.',
    ],
    'sd-wujud': [
      'Ketuk wadah untuk mengganti wujud. Geser ke atas untuk mempercepat partikel.',
      'Amati wujud dengan partikel paling berjauhan.',
      { phase: 'Gas' },
      'Partikel gas bebas bergerak mengisi wadah.',
    ],
    'sd-datar': [
      'Geser puncak segitiga. Pada bentuk lain, geser tepi untuk mengubah ukuran.',
      'Letakkan puncak tepat di tengah alas 10.',
      { shape: 'Segitiga', width: 10, x: 5 },
      'Dua sisi miringnya sama panjang.',
    ],
    'sd-cerna': [
      'Sentuh organ atau ketuk kartu di kanan untuk mengikuti perjalanan makanan.',
      'Temukan usus halus.',
      { step: 'Usus halus' },
      'Sebagian besar nutrisi diserap di sini.',
    ],
    'sd-surya': [
      'Geser orbit atau pilih planet. Buka tampilan dekat untuk menjelajah permukaannya.',
      'Cari Saturnus di antara planet lain.',
      { planet: 'Saturnus' },
      'Cincin lebar mengelilingi Saturnus.',
    ],
    'sd-napas': [
      'Geser ke bawah untuk menarik napas. Ketuk paru-paru untuk melihat alveolus.',
      'Perbesar tempat pertukaran gas.',
      { zoom: 'Alveolus' },
      'Oksigen bergerak ke darah, karbon dioksida bergerak keluar.',
    ],
    'sd-air': [
      'Ketuk laut, pohon, awan, hujan, tanah, atau sungai untuk menjelajahi 7 tahap siklus air.',
      'Temukan tahap saat air hujan jatuh dari awan (Presipitasi).',
      { stage: 'Presipitasi' },
      'Butiran air di awan menyatu hingga berat lalu jatuh ke Bumi sebagai hujan (presipitasi).',
    ],
    'sd-peta': [
      'Ketuk sebuah wilayah, lalu pilih provinsi untuk menyorot lokasinya.',
      'Jelajahi wilayah Papua.',
      { region: 'Papua' },
      'Perhatikan letaknya di bagian timur Indonesia.',
    ],
    'sd-budaya': [
      'Ketuk rumah untuk berpindah. Geser kaca pembesar untuk mengamati detail.',
      'Temukan atap Honai.',
      { region: 'Papua' },
      'Atapnya membulat seperti kubah.',
    ],
    'sd-foto': [
      'Geser matahari ke atas atau ke bawah untuk mengubah cahaya. Geser bagian akar untuk mengatur air.',
      'Hilangkan cahaya dan amati daun.',
      { light: 0 },
      'Tanpa cahaya, fotosintesis tidak berlangsung.',
    ],
    'smp-asam-basa': [
      'Pilih warna skala pH, lalu ketuk pipet untuk meneteskan indikator.',
      'Pilih pH netral pada suhu ruang.',
      { ph: 7 },
      'Indikator universal tampak hijau di sekitar pH 7.',
    ],
    'smp-ruang': [
      'Geser untuk memutar. Ketuk model untuk membuka lipatan atau irisan.',
      'Buka selimut dan kedua alas tabung.',
      { shape: 'Tabung', fold: 100, experiment: 'Model' },
      'Terlihat dua lingkaran dan satu persegi panjang.',
    ],
    'smp-denah': [
      'Geser perabot di denah. Ketuk ruang 3D untuk kembali ke denah.',
      'Lihat kursi di dalam bangunan.',
      { furniture: 'Kursi', view: 'Bangunan' },
      'Bandingkan posisi kursi dengan denah.',
    ],
    'smp-jantung': [
      'Ketuk jantung beberapa kali mengikuti iramamu atau geser grafik naik turun.',
      'Atur satu denyut setiap detik.',
      { bpm: 60 },
      'Satu menit memuat 60 detik.',
    ],
    'smp-energi': [
      'Geser ujung batang energi masuk dan terpakai.',
      'Samakan kedua batang pada 250 kkal.',
      { input: 250, output: 250 },
      'Kedua batang tokoh simulasi sama panjang.',
    ],
    'smp-tuas': [
      'Geser titik tumpu atau posisi gaya. Usap beban naik turun.',
      'Seimbangkan tuas jenis I dengan dua gaya 6 N di jarak sama.',
      { kind: 'I', pivot: 5, load: 6, force: 6 },
      'Momen kedua gaya sama besar dan berlawanan arah.',
    ],
    'smp-ohm': [
      'Usap baterai naik atau turun. Geser resistor ke kanan atau kiri. Ketuk komponen untuk mengenalnya.',
      'Pada rangkaian tunggal, pasangkan 9 V dengan 9 Ω.',
      { voltage: 9, resistance: 9, circuitMode: 'tunggal' },
      'Arus dalam model ini sebesar satu ampere.',
    ],
    'smp-forensik-detektif': [
      'Ketuk kaca pembesar untuk memilih bukti lain. Geser alat untuk mengatur bacaan.',
      'Periksa volume 50 ml.',
      { clue: 'Volume', volume: 50 },
      'Bacalah permukaan cairan sejajar dengan mata.',
    ],
    'smp-suhu': [
      'Geser kolom termometer dari bawah ke atas.',
      'Temukan titik beku air murni pada tekanan normal.',
      { temp: 0 },
      'Air murni dapat membeku pada 0 °C.',
    ],
    'smp-aljabar': [
      'Ketuk tanda tambah atau kurang untuk mengubah isi kotak x.',
      'Seimbangkan 2x + 3 = 11.',
      { a: 2, b: 3, rhs: 11, x: 4 },
      'Dua kali empat ditambah tiga sama dengan sebelas.',
    ],
    'smp-optik': [
      'Geser sumber cahaya. Pada lensa, geser titik fokus.',
      'Arahkan sinar ke cermin datar dengan sudut datang 45°.',
      { mode: 'Cermin datar', angle: 45 },
      'Sudut pantul juga 45° terhadap garis normal.',
    ],
    'smp-statistik': [
      'Geser tinggi setiap batang diagram.',
      'Samakan A dan B pada angka 12.',
      { a: 12, b: 12 },
      'Frekuensi A dan B sekarang sama.',
    ],
    'smp-peluang': [
      'Ketuk dadu atau koin untuk melempar. Lihat urutan hasilnya di bawah meja.',
      'Ganti dadu dengan koin.',
      { kind: 'Koin' },
      'Amati kedua sisi koin dalam beberapa lemparan.',
    ],
    'smp-koordinat': [
      'Geser titik ungu pada bidang. Perhatikan bayangannya.',
      'Bawa titik ke pusat koordinat.',
      { x: 0, y: 0 },
      'Di sini kedua sumbu berpotongan.',
    ],
    'smp-bunyi': [
      'Geser mendatar untuk frekuensi, vertikal untuk amplitudo. Ketuk gelombang untuk mendengar.',
      'Turunkan amplitudo sampai nol.',
      { amplitude: 0 },
      'Saat amplitudo nol, garisnya datar dan bunyi hilang.',
    ],
  };

  function valid(lab, s, patch) {
    const v = { ...s };
    for (const f of lab.fields) {
      const n = patch[f.key];
      if (n === undefined) continue;
      if (f.options) {
        if (f.options.includes(n)) v[f.key] = n;
      } else if (Number.isFinite(+n))
        v[f.key] = +clamp(f.min + Math.round((+n - f.min) / f.step) * f.step, f.min, f.max).toFixed(5);
    }
    if (lab.id === 'sd-pecahan') v.taken = Math.min(v.parts, v.taken);
    if (v.kind === 'Koin') v.face = Math.min(2, v.face);
    if (v.experiment === 'Berlubang') v.shape = 'Tabung berongga';
    if (v.experiment === 'Gabungan') v.shape = 'Tabung';
    if (v.experiment && v.experiment !== 'Model') v.fold = 0;
    if (v.experiment && v.experiment !== 'Kapasitas' && v.experiment !== 'Model') v.fill = 0;
    if (v.shape === 'Tabung berongga' && v.experiment === 'Kapasitas') v.shape = 'Tabung';
    if (v.shape === 'Tabung berongga') v.fill = 0;
    if (v.inner) v.inner = Math.min(v.inner, v.radius - 0.5);
    if (v.shape === 'Segitiga') v.x = Math.min(v.x, v.width);
    return v;
  }
  function available(k, s) {
    const shape = s.shape;
    if (!shape) return true;
    if (k === 'prismBaseMode' || k === 'triHeight')
      return (
        (shape === 'Prisma 3' || (s.experiment === 'Perbandingan' && s.other === 'Prisma 3')) &&
        (k === 'prismBaseMode' || s.prismBaseMode === 'siku-siku')
      );
    if (k === 'experiment') return true;
    if (k === 'other') return s.experiment === 'Perbandingan';
    if (k === 'section') return ['Irisan', 'Pemotongan'].includes(s.experiment);
    if (k === 'shape') return !['Gabungan', 'Berlubang'].includes(s.experiment);
    if (k === 'fold' && s.experiment !== 'Model' && s.experiment !== undefined) return false;
    if (k === 'fill' && !['Model', 'Kapasitas'].includes(s.experiment)) return false;
    if (
      s.experiment === 'Perbandingan' &&
      ['radius', 'height', 'depth', 'width', 'inner', 'piMode'].includes(k)
    )
      return true;
    const block = ['Kubus', 'Balok'].includes(shape),
      sphere = shape.toLowerCase().includes('bola');
    if ('radius inner piMode fill fold'.split(' ').includes(k)) {
      if (k === 'radius') return !block;
      if (k === 'piMode') return sphere || /Tabung|Kerucut/.test(shape);
      if (k === 'inner') return /berongga|terpancung/.test(shape);
      if (k === 'fill') return !s.fold && !/berongga/.test(shape);
      return true;
    }
    if (k === 'width') return block;
    if (k === 'depth') return shape === 'Balok';
    if (k === 'height') return !sphere && shape !== 'Kubus';
    return true;
  }
  K.mount = (host, id, o = {}) => {
    const lab = K.labs.find((l) => l.id === id);
    if (!lab) throw Error('Lab tidak dikenal: ' + id);
    const { el, asset, on, end, $, all } = start(host, o);
    const heart = id === 'smp-jantung',
      chance = id === 'smp-peluang',
      photo = id === 'sd-foto';
    const ohm = id === 'smp-ohm',
      clock = id === 'sd-jam',
      space = ['sd-jaring', 'smp-ruang', 'smp-denah', 'sd-surya'].includes(id);
    const [tip, goal, target, discovery] = playbook[id];
    const showLesson = !o.hideAnswer && o.explain !== false;
    const ideas = showLesson && o.ideas !== false;
    const matches = () => Object.entries(target).every(([k, v]) => s[k] === v);
    let solved = false,
      previousBeat = 0,
      tween = null;
    const moving = changes.includes(id);
    let s = valid(lab, lab.defaults, o.state || {}),
      cam = {},
      raf = 0,
      last = 0,
      t = 0,
      gone = false,
      paused = reduced(),
      visible = true,
      run = null,
      audio,
      compare = null,
      full = false;
    const fields = lab.fields
      .map(
        (f) =>
          '<label data-field="' +
          f.key +
          '"><span>' +
          f.label +
          (f.options ? '' : '<output></output>') +
          '</span>' +
          (f.options
            ? '<select data-k="' +
              f.key +
              '">' +
              f.options.map((v) => '<option>' + esc(v) + '</option>').join('') +
              '</select>'
            : '<input type="range" data-k="' +
              f.key +
              '" min="' +
              f.min +
              '" max="' +
              f.max +
              '" step="' +
              f.step +
              '">') +
          '</label>',
      )
      .join('');
    const camera = space
      ? '<div class="kl-row kl-tools">' +
        [
          ['out', '−'],
          ['in', '+'],
          ['front', 'Depan'],
          ['top', 'Atas'],
          ['side', 'Samping'],
          ['iso', 'Serong'],
          ['rotate', 'Putar 30°'],
          ...(!['sd-surya', 'smp-denah'].includes(id)
            ? [
                ['glass', 'Transparan'],
                ['edges', 'Rusuk'],
                ['dots', 'Titik'],
                ['size', 'Ukuran'],
              ]
            : []),
        ]
          .map(([a, b]) => actions(a, b))
          .join('') +
        '</div>'
      : '';
    const timer = clock
      ? '<div class="kl-time"></div><div class="kl-row kl-tools">' +
        actions('prev', '−1 menit') +
        actions('next', '+1 menit') +
        [0, 15, 30, 45].map((m) => actions('m' + m, ':' + pad(m))).join('') +
        '</div>'
      : '';
    el.innerHTML =
      '<div class="kl-split"><div class="kl-visual"><div class="kl-stage"><canvas width="1000" height="600" role="img" aria-label="' +
      lab.title +
      '"></canvas></div>' +
      (clock ? '<div class="kl-time"></div>' : '') +
      '<div class="kl-extra"></div><div class="kl-lesson"><strong></strong><p></p></div><div class="kl-hint"><img alt=""><span role="status"></span></div><div class="kl-idea"></div><details class="kl-alternatives"><summary>Alat bantu</summary>' +
      timer.replace('<div class="kl-time"></div>', '') +
      camera +
      '<div class="kl-row kl-bar">' +
      (moves.includes(id) ? actions('run', 'Mulai') : '') +
      (moving ? actions('pause', 'Jeda') : '') +
      actions('reset', 'Ulang', 'reset') +
      actions('expand', 'Perbesar', 'expand') +
      '</div>' +
      '</details></div>' +
      '<div class="kl-controls"><h3>Atur percobaan</h3>' +
      (clock ? '<label>Jam digital (24 jam)<input type="time" step="60" class="kl-digital"></label>' : '') +
      fields +
      '<div class="kl-row">' +
      actions('compare', 'Bandingkan', 'compare') +
      actions('note', 'Catat', 'note') +
      '</div></div></div>';
    const canvas = $('canvas');
    const quality =
      o.quality === 'low'
        ? 1
        : o.quality === 'high'
          ? 2
          : clamp(Math.ceil(((canvas.clientWidth || 500) * devicePixelRatio) / 500), 1, 2);
    canvas.width = 500 * quality;
    canvas.height = 300 * quality;
    const c = canvas.getContext('2d'),
      visual = $('.kl-visual'),
      hint = $('.kl-hint span');
    const pal =
      {
        'sd-surya': 'teman-orbit',
        'sd-jam': 'koko-laboratorium',
        'smp-denah': 'teman-arsitek',
        'smp-ruang': 'teman-arsitek',
        'sd-jaring': 'teman-arsitek',
        'sd-gizi': 'koko-koki',
        'sd-budaya': 'koko-nusantara',
        'sd-peta': 'koko-nusantara',
      }[id] || (lab.category === 'Tubuh' ? 'teman-dokter' : 'koko-laboratorium');
    $('.kl-hint img').src = asset(pal + '.webp');
    canvas.className = 'kl-touch';
    canvas.setAttribute('aria-label', lab.title + '. ' + tip);
    canvas.tabIndex = 0;
    const lesson = $('.kl-lesson'),
      prompt = $('.kl-idea'),
      tools = $('.kl-alternatives');
    lesson.hidden = !showLesson;
    prompt.hidden = !ideas;
    const extra = $('.kl-extra');
    const isOpenHeart = () =>
      heart && !o.hideAnswer && s.view === lab.fields.find((f) => f.key === 'view').options[1];
    const stageH = () => (isOpenHeart() ? K.heartHeight : 300);
    if (heart && !o.hideAnswer) {
      const views = lab.fields.find((f) => f.key === 'view').options;
      const tabs = document.createElement('div');
      tabs.className = 'kl-phys-tabs';
      tabs.setAttribute('role', 'group');
      tabs.setAttribute('aria-label', 'Tampilan jantung');
      tabs.innerHTML = views
        .map(
          (v, i) =>
            '<button type="button" data-heart="' +
            i +
            '" aria-label="' +
            esc(v) +
            '">' +
            (i ? 'Peredaran darah &amp; jantung terbuka' : 'Denyut &amp; EKG') +
            '</button>',
        )
        .join('');
      $('.kl-stage').before(tabs);
      on(tabs, 'click', (e) => {
        const btn = e.target.closest('[data-heart]');
        if (btn) change({ view: views[+btn.dataset.heart] }, 'view');
      });
      extra.classList.add('kl-heart-picker');
      extra.innerHTML =
        '<div class="kl-blood-key"><b>● Miskin O₂</b><b>● Kaya O₂</b></div><label>Pilih bagian<select aria-label="Bagian jantung dan pembuluh"><option value="">Seluruh jalur</option>' +
        Object.entries(K.heartParts)
          .map(([k, [name]]) => '<option value="' + k + '">' + name + '</option>')
          .join('') +
        '</select></label>';
      on(extra.querySelector('select'), 'change', (e) => {
        cam.part = e.target.value;
        sync();
      });
      lesson.setAttribute('aria-live', 'polite');
    }
    if (chance) {
      const bar = document.createElement('div');
      bar.className = 'kl-roll-bar';
      bar.append($('[data-act=run]'), document.createElement('output'));
      bar.lastChild.setAttribute('aria-live', 'polite');
      extra.append(bar);
    }
    if (photo && !o.hideAnswer) {
      extra.innerHTML =
        '<div class="kl-photo-state"><span></span><meter aria-label="Laju fotosintesis simulasi" min="0" max="100"></meter></div>';
    }
    if (ohm) {
      el.classList.add('kl-electric');
      const tiny = {
        tunggal: 'M3 14H20M40 14H57M20 8H40V20H20Z',
        seri: 'M2 14H9M9 8H24V20H9ZM24 14H36M36 8H51V20H36ZM51 14H58',
        paralel:
          'M1 14H12M12 6V22M12 6H22M12 22H22M22 2H38V10H22ZM22 18H38V26H22ZM38 6H48M38 22H48M48 6V22M48 14H59',
      };
      const row = document.createElement('div');
      row.className = 'kl-circuits';
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', 'Pilih rangkaian');
      row.innerHTML = Object.entries(K.ohmModes)
        .map(
          ([mode, name]) =>
            '<button type="button" data-circuit="' +
            mode +
            '" data-exset="circuitMode:' +
            mode +
            '"><svg viewBox="0 0 60 28" width="49" height="23" aria-hidden="true"><path d="' +
            tiny[mode] +
            '" stroke="currentColor" fill="none" stroke-width="3" stroke-linejoin="round" /></svg>' +
            name +
            '</button>',
        )
        .join('');
      $('.kl-stage').before(row);
      on(row, 'click', (e) => {
        const b = e.target.closest('[data-circuit]');
        if (!b) return;
        change({ circuitMode: b.dataset.circuit }, 'circuitMode');
      });
      extra.innerHTML =
        '<div class="kl-meterline" aria-label="Pembacaan alat ukur"></div><div class="kl-share"><div class="kl-share-labels"><span></span><span></span></div><div class="kl-track"><i></i></div></div><p class="kl-traces"></p>';
      extra.hidden = !!o.hideAnswer;
      $('[data-k="r2"]').dataset.ex = 'r2';
    }
    if (['sd-datar', 'sd-jaring', 'smp-ruang'].includes(id) && showLesson) {
      const shapes = lab.fields.find((f) => f.key === 'shape').options;
      extra.innerHTML =
        '<div class="kl-shapes" aria-label="Pilih gambar bangun">' +
        shapes
          .map(
            (shape) =>
              '<button type="button" aria-label="' +
              shape +
              '" data-shape="' +
              shape +
              '"><canvas width="200" height="120" aria-hidden="true"></canvas><small>' +
              shape +
              '</small></button>',
          )
          .join('') +
        '</div>';
      for (const b of extra.querySelectorAll('button')) {
        const c = b.firstElementChild.getContext('2d');
        c.scale(0.4, 0.4);
        K.draw(c, lab, { ...lab.defaults, shape: b.dataset.shape, fold: 0 }, 0, asset, null, {});
      }
      on(extra, 'click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        run = null;
        change(
          {
            shape: b.dataset.shape,
            ...(['Gabungan', 'Berlubang'].includes(s.experiment) ? { experiment: 'Model' } : {}),
          },
          'shape',
        );
      });
    }
    if (id === 'sd-peta' && showLesson) {
      extra.innerHTML = '<label>Provinsi <select aria-label="Provinsi"></select></label>';
      on(extra.querySelector('select'), 'change', (e) => {
        cam.province = +e.target.value;
        sync();
      });
    }
    if (id === 'sd-surya' && showLesson) {
      const order = ['Merkurius', 'Venus', 'Bumi', 'Mars', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus'];
      extra.innerHTML =
        '<div class="kl-planets">' +
        order
          .map(
            (name, i) =>
              '<button type="button" data-planet="' +
              name +
              '" aria-label="' +
              name +
              '"><span style="--p:' +
              ['#998776', '#de8420', '#157aba', '#e3552b', '#c38451', '#ebaf48', '#50bcce', '#2940ca'][i] +
              ';--d:' +
              [20, 26, 27, 21, 36, 30, 28, 27][i] +
              'px"></span><small>' +
              name +
              '</small></button>',
          )
          .join('') +
        '</div>';
      const selectPlanet = (e) => {
        const b = e.target.closest('[data-planet]');
        if (!b) return;
        if (e.type === 'pointerup' && e.pointerType !== 'touch') return;
        if (e.type === 'click' && e.detail && e.pointerType === 'touch') return;
        cam.close = true;
        cam.spin = 0;
        cam.tilt = 0;
        cam.zoom = 1;
        change({ planet: b.dataset.planet }, 'planet');
      };
      on(extra, 'pointerup', selectPlanet);
      on(extra, 'click', selectPlanet);
    }
    function context() {
      if (!showLesson) return;
      const [title, text] = K.describe(lab, s, cam);
      if (lesson.firstChild.textContent !== title) lesson.firstChild.textContent = title;
      if (lesson.lastChild.textContent !== text) lesson.lastChild.textContent = text;
      if (id === 'sd-peta') {
        const list = K.provinces[lab.fields[0].options.indexOf(s.region)],
          select = extra.querySelector('select');
        if (select.dataset.region !== s.region) {
          select.dataset.region = s.region;
          select.innerHTML = list.map(([n], i) => '<option value="' + i + '">' + n + '</option>').join('');
        }
        select.value = cam.province || 0;
        if (typeof select._bkSyncLabel202 === 'function') select._bkSyncLabel202();
      }
      if (s.shape)
        for (const b of extra.querySelectorAll('button'))
          b.setAttribute('aria-pressed', b.dataset.shape === s.shape);
      if (id === 'sd-surya')
        for (const btn of extra.querySelectorAll('button'))
          btn.setAttribute('aria-pressed', btn.dataset.planet === s.planet);
      if (ideas) {
        const next = solved
          ? '✓ Berhasil! ' +
            (matches() ? discovery : 'Kamu sudah mencoba ide Koko. Sekarang coba caramu sendiri.')
          : 'Coba yuk! ' + goal;
        if (prompt.textContent !== next) prompt.textContent = next;
        prompt.classList.toggle('kl-found', solved);
      }
    }
    function ripple(x, y, win = false) {
      if (reduced() || (paused && moving)) return;
      const dot = document.createElement('i');
      dot.className = win ? 'kl-pop' : 'kl-ripple';
      dot.style.left = x / 5 + '%';
      dot.style.top = y *100/stageH() + '%';
      if (win) dot.innerHTML = '<b>✦</b> ✧ <b>✦</b>';
      $('.kl-stage').append(dot);
      dot.addEventListener('animationend', () => dot.remove(), { once: true });
    }
    on(canvas, 'keydown', (e) => {
      if (e.key === 'Enter') {
        tools.open = true;
        tools.querySelector('button')?.focus();
      }
    });

    const entries = lab.fields.map((f) => [f, $('[data-k="' + f.key + '"]')]);
    const get = () => ({ ...s }),
      button = (a) => $('[data-act="' + a + '"]');
    function say(str, success = false) {
      hint.textContent = str;
      $('.kl-hint').dataset.ok = success ? 'yes' : 'no';
    }
    const welcome = () =>
      say(
        id === 'sd-surya'
          ? cam.close
            ? 'Usap planet untuk memutarnya. Ketuk sekali untuk kembali ke orbit.'
            : 'Ketuk planet untuk melihatnya dari dekat. Geser atau cubit untuk menjelajahi orbit.'
          : tip,
      );
    function draw() {
      if (gone) return;
      c.setTransform(quality, 0, 0, quality, 0, 0);
      let frame = s;
      cam.barValues = null;
      if (tween) {
        const u = clamp((performance.now() - tween.start) / tween.duration, 0, 1);
        cam.pop = Math.sin(u * Math.PI);
        frame = { ...s };
        for (const k of tween.keys) frame[k] = tween.from[k] + (s[k] - tween.from[k]) * (1 - (1 - u) ** 3);
        if (id === 'smp-energi') {
          // Only bar lengths interpolate. All text and the pose follow the committed integers.
          cam.barValues = [frame.input, frame.output];
          frame = s;
        }
        if (u >= 1) {
          tween = null;
          cam.pop = 0;
        }
      }
      K.draw(c, lab, frame, t, asset, draw, cam, !!o.hideAnswer);
    }
    function sync() {
      if (heart) {
        const open = isOpenHeart(),
          h = stageH();
        if (canvas.height !== h * quality) canvas.height = h * quality;
        canvas.style.aspectRatio = '500 / ' + h;
        extra.hidden = !open;
        if (!o.hideAnswer) {
          for (const b of all('[data-heart]'))
            b.setAttribute('aria-pressed', String(Boolean(+b.dataset.heart) === open));
          const pick = extra.querySelector('select');
          pick.value = cam.part || '';
          pick._bkSyncLabel202?.();
        }
        const help = open
          ? 'Ketuk ruang jantung, katup emas, organ, atau pembuluh untuk mengenali fungsinya.'
          : 'Ketuk jantung beberapa kali mengikuti iramamu atau geser grafik naik turun.';
        if (hint.textContent !== help) say(help);
        canvas.setAttribute(
          'aria-label',
          o.hideAnswer
            ? lab.title + '. ' + tip
            : lab.title + '. ' + s.view +
                '. ' +
                s.bpm +
                ' denyut per menit. ' +
                (cam.part ? K.heartParts[cam.part][0] + '. ' : '') +
                help,
        );
      }
      if (photo) {
        const rate = K.photoRate(s),
          status = K.photoStatus(s);
        if (!o.hideAnswer) {
          const bar = $('.kl-photo-state');
          bar.dataset.stop = String(!rate);
          bar.querySelector('span').textContent = 'Laju simulasi ' + rate + '% · ' + status;
          bar.querySelector('meter').value = rate;
        }
        canvas.setAttribute(
          'aria-label',
          lab.title + '. ' + (o.hideAnswer ? '' : status + '. Laju simulasi ' + rate + '%. ') + tip,
        );
      }
      if (chance) {
        const result = s.kind === 'Koin' ? (s.face === 1 ? 'Angka 1' : 'Bintang ★') : 'Mata dadu ' + s.face;
        const status = cam.roll ? 'Sedang dilempar…' : o.hideAnswer ? '' : result;
        $('.kl-roll-bar output').textContent = status;
        canvas.setAttribute('aria-label', lab.title + '. ' + s.kind + '. ' + status + ' ' + tip);
        canvas.setAttribute('aria-busy', String(!!cam.roll));
        button('run').disabled = !!cam.roll;
      }
      if (ohm) {
        const m = K.ohmState(s);
        for (const b of all('[data-circuit]'))
          b.setAttribute('aria-pressed', String(b.dataset.circuit === s.circuitMode));
        if (!o.hideAnswer) {
          const v = K.ohmValue;
          const values = [
            ['Hambatan total', v(m.R, 'Ω')],
            ['Arus total', v(m.I, 'A')],
            ['Daya', v(m.V * m.I, 'W')],
          ];
          const bar = $('.kl-meterline');
          const share = $('.kl-share');
          share.hidden = !(m.series || m.parallel) || !m.V;
          if (!share.hidden) {
            const unit = m.parallel ? 'A' : 'V';
            const key = m.parallel ? 'current' : 'volts';
            const amounts = m.parts.map((part) => part[key]);
            all('.kl-share-labels span').forEach(
              (label, i) => (label.textContent = m.parts[i].name + ' · ' + v(amounts[i], unit)),
            );
            $('.kl-track i').style.width = (100 * amounts[0]) / (amounts[0] + amounts[1]) + '%';
          }
          $('.kl-traces').textContent = !m.V
            ? 'Tegangan nol, tidak ada arus.'
            : m.parallel
              ? 'Pembagian arus di dua cabang'
              : m.series
                ? 'Pembagian tegangan pada dua resistor'
                : 'Titik kuning menunjukkan arah arus konvensional.';
          bar.innerHTML = values
            .map(([name, value]) => '<span>' + name + '<strong>' + value + '</strong></span>')
            .join('');
          canvas.setAttribute(
            'aria-label',
            lab.title +
              '. Rangkaian ' +
              m.mode +
              '. ' +
              m.parts.map((p) => p.name + ' ' + p.n + ' ohm').join(', ') +
              (o.hideAnswer ? '. ' : '. Arus total ' + v(m.I, 'A') + '. ') +
              tip,
          );
        }
      }
      context();
      for (const [f, node] of entries) {
        const wrap = node.closest('label');
        if (heart && f.key === 'view') wrap.hidden = true;
        if (chance && f.key === 'face') wrap.hidden = !!o.hideAnswer;
        if (ohm) wrap.hidden = f.key === 'circuitMode' || (f.key === 'r2' && s.circuitMode === 'tunggal');
        if (['smp-ruang', 'sd-jaring'].includes(id)) wrap.hidden = !available(f.key, s);
        if (o.linkedControls && ['wallHeight', 'prismBaseMode', 'triHeight'].includes(f.key))
          wrap.hidden = true;
        if (id === 'smp-ruang' && f.key === 'radius')
          wrap.querySelector('span').firstChild.nodeValue =
            s.shape === 'Prisma 3' && s.prismBaseMode === 'siku-siku' ? 'Alas segitiga' : f.label;
        if (id === 'sd-datar')
          wrap.hidden =
            (f.key === 'x' && s.shape !== 'Segitiga') ||
            (f.key === 'height' &&
              ['Persegi', 'Lingkaran', 'Setengah lingkaran', 'Segi lima', 'Segi enam'].includes(s.shape));
        if (id === 'smp-forensik-detektif')
          wrap.hidden =
            f.key !== 'clue' &&
            !{ Massa: ['mass'], Volume: ['volume'], Noda: ['ph'], Waktu: ['hour', 'minute'] }[
              s.clue
            ].includes(f.key);
        if (id === 'smp-optik') wrap.hidden = f.key === 'focus' && !s.mode.startsWith('Lensa');
        if (!f.options) {
          const limit = {
            taken: s.parts,
            face: s.kind === 'Koin' ? 2 : 6,
            inner: s.radius - 0.5,
            x: id === 'sd-datar' ? s.width : f.max,
          }[f.key];
          node.max = limit ?? f.max;
          wrap.querySelector('output').textContent = String(s[f.key]).replace('.', ',');
        }
        node.value = s[f.key];
        if (typeof node._bkSyncLabel202 === 'function') node._bkSyncLabel202();
      }
      if (clock) {
        $('.kl-digital').value = pad(s.hour) + ':' + pad(s.minute);
        $('.kl-time').textContent = o.hideAnswer
          ? ''
          : s.format === '12 jam'
            ? pad(s.hour % 12 || 12) + ':' + pad(s.minute) + (s.hour < 12 ? ' AM' : ' PM')
            : pad(s.hour) + ':' + pad(s.minute);
      }
      if (moving) button('pause').textContent = paused ? 'Gerakkan' : 'Jeda';
      if (space) {
        if (id === 'smp-ruang' || id === 'sd-jaring') {
          const round = /bola|Bola|Kerucut|Tabung/.test(s.shape);
          button('dots').hidden = round;
          button('edges').hidden = round;
          button('size').hidden =
            !!s.fold || ['Irisan', 'Pemotongan', 'Perbandingan'].includes(s.experiment) || !!o.hideAnswer;
          for (const k of ['rotate', 'front', 'top', 'side', 'iso', 'glass'])
            button(k).hidden = s.experiment === 'Irisan';
        }
        for (const key of ['glass', 'edges', 'dots', 'size'])
          button(key)?.setAttribute('aria-pressed', String(cam[key] ?? key === 'edges'));
        if (id === 'smp-denah') $('.kl-tools').hidden = s.view === 'Denah';
      }
      if (id === 'smp-energi') {
        const statusAria = o.hideAnswer
          ? ''
          : s.input < s.output
            ? ' Koko tampak lelah karena energi terpakai lebih besar.'
            : s.input === s.output
              ? ' Energi masuk dan terpakai seimbang.'
              : ' Energi masuk mencukupi kebutuhan simulasi.';
        canvas.setAttribute('aria-label', lab.title + '.' + statusAria + ' ' + tip);
      }
      if (id === 'smp-tuas') {
        const name = $('[data-field=pivot] span').firstChild;
        name.nodeValue = s.kind === 'I' ? 'Titik tumpu' : s.kind === 'II' ? 'Posisi beban' : 'Posisi kuasa';
      }
      if (clock && o.hideAnswer) $('.kl-digital').closest('label').hidden = true;
      if (id === 'smp-ruang') button('run').hidden = !['Model', 'Kapasitas'].includes(s.experiment);
      if (button('run'))
        button('run').textContent = run
          ? 'Hentikan'
          : id === 'smp-peluang'
            ? 'Lempar'
            : id === 'smp-bunyi'
              ? 'Putar nada'
              : 'Mulai';
      draw();
    }
    function change(patch, key, emit = true) {
      const prev = s;
      s = valid(lab, s, patch);
      if (ohm) {
        if (s.circuitMode !== prev.circuitMode) {
          cam.probe = null;
          cam.flows = {};
          if (!paused && !reduced())
            canvas.animate([{ opacity: 0.62 }, { opacity: 1 }], { duration: 210, easing: 'ease-out' });
        }
        if (['voltage', 'resistance', 'r2'].includes(key)) cam.probe = key;

        if (key === 'external') cam.probe = null;
      }
      if (s.region !== prev.region && key !== 'pin') cam.province = 0;
      if (id === 'sd-gizi' && ['staple', 'protein', 'fruit', 'veg'].includes(key)) cam.food = key;
      if (id === 'sd-surya' && key === 'planet') welcome();
      if (id === 'sd-surya' && key === 'external') {
        cam.close = false;
        welcome();
      }
      if (id === 'paud-bentuk' && key === 'piece') cam.picked = true;
      if (key === 'pattern') cam.picked = false;
      if (chance) {
        cam.roll = null;
        if (prev.kind !== s.kind || key === 'kind') cam.history = [];
        else if (key === 'face' || (key === 'external' && Object.hasOwn(patch, 'face')))
          cam.history = [...(cam.history || []), s.face].slice(-9);
      }
      if (heart && prev.view !== s.view) cam.part = null;
      if (key === 'reset' || key === 'external') solved = false;
      if (
        ideas &&
        !solved &&
        !el.closest('.lb210Shell')?.querySelector('.lb210ChBox') &&
        emit &&
        key !== 'reset' &&
        matches() &&
        Object.keys(target).some((k) => prev[k] !== s[k])
      ) {
        solved = true;
        ripple(50 * 5, 94, true);
        sound(590, 0.19, 0.018);
      }
      if (!heart && ['shape', 'view'].includes(key)) cam = {};
      if (key === 'shape') {
        s.fold = 0;
        if ('fill' in s) s.fill = 0;
      }
      if (key === 'experiment') {
        cam = {};
        if (s.experiment === 'Kapasitas') {
          if (s.shape === 'Tabung berongga') s.shape = 'Tabung';
          s.fill = 50;
        }
      }
      if (s.fold && s.fill) s.fill = 0;
      tween = null;
      cam.pop = 0;
      if (emit && !run && !paused && !reduced() && key !== 'reset' && prev[key] !== s[key]) {
        // Only interpolate continuous visual properties. Counters and learning state stay discrete.
        const continuous = {
          'paud-warna': ['r', 'g', 'b'],
          'paud-cat': ['mix'],
          'sd-magnet': ['distance'],
          'paud-magnet': ['distance'],
          'sd-takaran': ['volume'],
          'sd-gerhana': ['offset'],
          'sd-napas': ['air'],

          'smp-energi': ['input', 'output'],
          'sd-datar': ['height', 'width', 'x'],
          'smp-denah': ['x', 'y'],
        };
        const keys = (continuous[id] || []).filter((k) => prev[k] !== s[k]);
        if (
          keys.length ||
          ['sd-pecahan', 'sd-gizi', 'paud-bentuk', 'paud-timbang', 'smp-aljabar'].includes(id)
        ) {
          tween = { keys, from: prev, start: performance.now(), duration: keys.length ? 160 : 310 };
        }
        schedule();
      }
      sync();
      if (ohm) schedule();
      if (emit) o.onChange?.(get(), key);
    }
    function tick(now) {
      raf = 0;
      if (gone || !visible || document.hidden) return;
      const delta = last ? Math.min(0.09, (now - last) / 1000) : 0;
      if (delta < 0.032 && last) {
        schedule();
        return;
      }
      last = now;
      if (!paused && moving) {
        if (heart) cam.beats = (cam.beats || 0) + (delta * s.bpm) / 60;
        if (id === 'sd-surya' && cam.close) cam.spin = (cam.spin || 0) + delta * 0.18;
        if (id === 'sd-surya') cam.orbit = (cam.orbit || 0) + delta * s.speed;
        t += delta;
      }
      if (cam.roll) {
        cam.roll.p = clamp((now - cam.roll.start) / 1120, 0, 1);
        if (cam.roll.p >= 1 || reduced() || paused) {
          finishThrow();
          return;
        }
      }
      if (run) {
        run.elapsed += delta;
        const { key, from, to, elapsed, duration } = run,
          p = Math.min(1, elapsed / duration);
        if (p === 1) run = null;
        change({ [key]: from + (to - from) * p }, key);
      } else draw();
      schedule();
    }
    function schedule() {
      if (
        !gone &&
        !raf &&
        visible &&
        !document.hidden &&
        (run ||
          tween ||
          cam.roll ||
          (moving && !chance && !paused && (!ohm || (s.voltage > 0 && !o.hideAnswer))))
      )
        raf = requestAnimationFrame(tick);
    }
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      schedule();
    });
    obs.observe(canvas);
    on(document, 'visibilitychange', () => {
      last = 0;
      schedule();
    });
    on(el, 'input', (e) => {
      if (e.target.classList.contains('kl-digital') && e.target.value) {
        const [hour, minute] = e.target.value.split(':').map(Number);
        change({ hour, minute }, 'minute');
        return;
      }
      const key = e.target.dataset.k;
      if (!key) return;
      run = null;
      welcome();
      change({ [key]: e.target.value }, key);
    });
    function sound(hz, length = 0.13, gain = 0.025) {
      if (o.muted) return;
      try {
        audio ??= new AudioContext();
        audio.resume().catch(() => {});
        // A rapid series of taps cannot stack simultaneous tones.
        if (audio._klVoice) audio._klVoice.stop();

        const osc = audio.createOscillator(),
          amp = audio.createGain(),
          a = audio.currentTime;
        audio._klVoice = osc;
        osc.onended = () => {
          if (audio?._klVoice === osc) audio._klVoice = null;
        };
        osc.frequency.value = hz;
        amp.gain.setValueAtTime(0, a);
        amp.gain.linearRampToValueAtTime(gain, a + 0.018);
        amp.gain.linearRampToValueAtTime(0, a + length);
        osc.connect(amp).connect(audio.destination);
        osc.start();
        osc.stop(a + length + 0.01);
      } catch {}
    }
    function finishThrow() {
      if (!cam.roll) return;
      const face = cam.roll.face;
      change({ face }, 'face');
      o.onAction?.('run', get());
    }
    function startRun() {
      if (run) {
        run = null;
        sync();
        return;
      }
      if (id === 'smp-bunyi') {
        sound(s.frequency, 0.7, s.amplitude * 0.00045);
        say(o.muted ? 'Suara dinonaktifkan.' : 'Frekuensi ' + s.frequency + ' Hz');
        return;
      }
      if (chance) {
        if (cam.roll) return;
        const face = 1 + Math.floor(Math.random() * (s.kind === 'Koin' ? 2 : 6));
        cam.roll = { face, p: 0, start: performance.now() };
        if (reduced() || paused) finishThrow();
        else {
          last = 0;
          sync();
          schedule();
        }
        return;
      }
      const key = {
        'sd-gravitasi': 'time',
        'sd-takaran': 'volume',
        'sd-napas': 'air',
        'sd-cerna': 'step',
        'sd-air': 'stage',
        'paud-tanaman': 'day',
        'sd-ekosistem': 'step',
        'sd-sehat': 'step',
        'sd-wujud': 'phase',
        'sd-jaring': 'fold',
        'smp-ruang': 'fold',
        'sd-pecahan': 'taken',
        'paud-hitung': 'groups',
      }[id];
      if (s.experiment === 'Kapasitas') {
        if (reduced()) {
          change({ fill: s.fill === 100 ? 0 : 100 }, 'fill');
          return;
        }
        run = { key: 'fill', from: s.fill, to: s.fill === 100 ? 0 : 100, elapsed: 0, duration: 2 };
        sync();
        schedule();
        return;
      }
      if (!key) return;
      const f = lab.fields.find((f) => f.key === key);
      if (f.options) {
        change({ [key]: f.options[(f.options.indexOf(s[key]) + 1) % f.options.length] }, key);
        return;
      }
      const endValue =
        key === 'time'
          ? Math.ceil(Math.sqrt((2 * s.height) / 1.62) * 20) / 20
          : key === 'taken'
            ? s.parts
            : f.max;
      const back = s[key] === endValue && key !== 'time',
        from = key === 'time' ? 0 : s[key],
        to = back ? f.min : endValue;
      if (reduced()) {
        change({ [key]: to }, key);
        return;
      }
      run = { key, from, to, elapsed: 0, duration: key === 'time' ? endValue : 2.1 };
      sync();
      schedule();
    }
    function toggle() {
      full = !full;
      visual.classList.toggle('kl-full', full);
      button('expand').innerHTML = icon('expand') + (full ? 'Kembali' : 'Perbesar');
      button('expand').focus({ preventScroll: true });
    }
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && full) {
        e.preventDefault();
        toggle();
      }
    });
    on(el, 'click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const a = b.dataset.act;
      if (!a) return;
      if (a === 'run') {startRun();if(chance)return}
      if (a === 'pause') {
        tween = null;
        cam.pop = 0;
        paused = !paused;
        if(paused&&cam.roll)finishThrow();
        run = null;
        sync();
        schedule();
      }
      if (a === 'reset') {
        cam = {};
        previousBeat = 0;
        compare = null;
        run = null;
        paused = reduced();
        t = 0;
        welcome();
        change(lab.defaults, 'reset');
        schedule();
      }
      if (a === 'expand') toggle();
      if (a === 'note' && !o.onAction) say('Catatan tersedia setelah integrasi profil.');
      if (a === 'compare' && !o.onAction) {
        say(
          compare
            ? lab.fields
                .map((f) =>
                  compare[f.key] !== s[f.key] ? f.label + ' ' + compare[f.key] + ' → ' + s[f.key] : '',
                )
                .filter(Boolean)
                .join(' · ') || 'Kedua pengaturan sama.'
            : 'Ubah pengaturan, lalu bandingkan lagi.',
        );
        compare = compare ? null : get();
      }
      if (clock) {
        if (a === 'next' || a === 'prev') {
          const m = (s.hour * 60 + s.minute + (a === 'next' ? 1 : -1) + 1440) % 1440;
          change({ hour: Math.floor(m / 60), minute: m % 60 }, 'minute');
        }
        if (/^m\d+$/.test(a)) change({ minute: +a.slice(1) }, 'minute');
      }
      if (space) {
        if (['front', 'top', 'side', 'iso'].includes(a))
          [cam.yaw, cam.pitch] = {
            front: [0, 0],
            top: [0, Math.PI / 2],
            side: [Math.PI / 2, 0],
            iso: [-0.57, 0.44],
          }[a];
        if (a === 'rotate') cam.yaw = (cam.yaw ?? -0.57) + Math.PI / 6;
        if (['glass', 'edges', 'dots', 'size'].includes(a)) cam[a] = !(cam[a] ?? a === 'edges');
        if (['in', 'out'].includes(a))
          cam.zoom = clamp((cam.zoom || 1) * (a === 'in' ? 1.2 : 1 / 1.2), 0.55, 3);
        sync();
      }
      o.onAction?.(a, get());
    });
    const pointers = new Map();
    let drag = null,
      pinch = null;
    function pos(e) {
      const r = canvas.getBoundingClientRect();
      return [((e.clientX - r.left) * 500) / r.width, ((e.clientY - r.top) * stageH()) / r.height];
    }
    function spread() {
      const [[x, y], [a, b]] = [...pointers.values()];
      return Math.hypot(x - a, y - b) || 1;
    }
    const dialAngle = (x, y) => ((Math.atan2(x - 250, 148 - y) / Math.PI) * 30 + 60) % 60;
    const circular = (a, b, m) => ((a - b + 1.5 * m) % m) - m / 2;
    on(canvas, 'pointerdown', (e) => {
      if (!canvas.classList.contains('kl-touch')) return;
      const [x, y] = pos(e);
      if (!pinch) ripple(x, y);
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, [x, y]);
      run = null;
      if (pointers.size === 2 && space) {
        pinch = { spread: spread(), zoom: cam.zoom || 1 };
        return;
      }
      drag = {
        x,
        y,
        yaw: cam.yaw ?? (id === 'sd-surya' ? 0.1 : id === 'smp-denah' ? -0.55 : -0.57),
        pitch: cam.pitch ?? (id === 'sd-surya' ? 0.56 : 0.44),
        moved: false,
        spin: cam.spin || 0,
        base: get(),
        scrub: 0,
        lastX: x,
      };
      if (clock) {
        const a = dialAngle(x, y),
          d = Math.hypot(x - 250, y - 148),
          u = Math.abs(circular(a, s.minute, 60)),
          v = Math.abs(circular(a, (s.hour % 12) * 5 + s.minute / 12, 60));
        drag.minute = d > 77 || u + 2 < v;
        drag.previous = a;
      }
    });
    function cycle(key) {
      const opts = lab.fields.find((f) => f.key === key).options;
      change({ [key]: opts[(opts.indexOf(s[key]) + 1) % opts.length] }, key);
    }
    function interact(x, y, tap) {
      const set = (key, v) => change({ [key]: v }, key);
      if (clock) {
        const a = dialAngle(x, y);
        if (drag.minute) {
          const m = Math.round(a) % 60,
            delta = circular(m, s.minute, 60);
          const val = (s.hour * 60 + s.minute + delta + 1440) % 1440;
          change({ hour: Math.floor(val / 60), minute: m }, 'minute');
        } else
          set('hour', (s.hour + circular(Math.round((a - s.minute / 12) / 5), s.hour % 12, 12) + 24) % 24);
        return;
      }
      const choice = (key, i) => set(key, lab.fields.find((f) => f.key === key).options[i]);
      const nearest = (points) =>
        points.map(([a, b], i) => [Math.hypot(a - x, b - y), i]).sort((p, q) => p[0] - q[0])[0][1];
      const dx = x - drag.x,
        dy = y - drag.y;
      if (id === 'sd-surya' && cam.close) {
        if (tap) {
          cam.close = false;
          cam.zoom = 1;
          welcome();
        } else {
          cam.spin = drag.spin + dx / 90;
          cam.tilt = clamp(dy / 125, -0.8, 0.8);
        }
        draw();
        return;
      }
      if (tap && id === 'smp-denah' && s.view === 'Bangunan') {
        set('view', 'Denah');
        return;
      }
      if (tap && id === 'smp-denah' && (y < 38 || y > 250)) {
        set('view', 'Bangunan');
        return;
      }
      if (tap && (id === 'smp-ruang' || id === 'sd-jaring')) {
        if (s.experiment === 'Pemotongan' || s.experiment === 'Irisan') set('section', 100 - y / 3);
        else if (s.experiment === 'Perbandingan') cycle('other');
        else if (s.experiment === 'Gabungan' || s.experiment === 'Berlubang') set('experiment', 'Model');
        else startRun();
        return;
      }
      if (id === 'smp-denah' && s.view === 'Denah') {
        const [a, b, k] = cam.room;
        const [w, d] = K.furniture(s);
        change(
          {
            x: (((x - a) / k - w / 2) / (s.width - w)) * 100,
            y: (((y - b) / k - d / 2) / (s.depth - d)) * 100,
          },
          'x',
        );
        return;
      }
      if (space) {
        if (tap && cam.planets) {
          const candidates = cam.planets
            .slice()
            .sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y));
          const p = candidates[0];
          if (p && Math.hypot(p[0] - x, p[1] - y) < 27) {
            cam.close = true;
            cam.spin = 0;
            cam.zoom = 1;
            set('planet', p[2]);
          } else {
            cam.zoom = 1;
            cam.yaw = 0.1;
            cam.pitch = 0.56;
            draw();
          }
        } else {
          cam.yaw = drag.yaw + (x - drag.x) * 0.012;
          cam.pitch = clamp(drag.pitch + (y - drag.y) * 0.012, -Math.PI / 2, Math.PI / 2);
          draw();
        }
        return;
      }
      if (id === 'sd-datar') {
        if (s.shape === 'Segitiga') change({ x: (x - 250) / 18 + s.width / 2, height: (145 - y) / 9 }, 'x');
        else if (['Persegi', 'Lingkaran', 'Setengah lingkaran', 'Segi lima', 'Segi enam'].includes(s.shape))
          set('width', Math.abs(x - 250) / 9);
        else change({ width: Math.abs(x - 250) / 9, height: Math.abs(145 - y) / 9 }, 'width');
        return;
      }
      if (id === 'sd-gerhana') {
        if (tap && x < 150) cycle('kind');
        else set('offset', y - 144);
        return;
      }
      if (id === 'sd-gravitasi') {
        if (tap) startRun();
        else set('time', (x / 500) * 8);
        return;
      }
      if (id === 'sd-listrik') {
        if (tap) {
          if (x < 140) cycle('wiring');
          else if (y < 197) cycle('bulb');
          else cycle('power');
        } else if (drag.y > 150) {
          cam.wire = [x, y];
          draw();
        }
        return;
      }
      if (id === 'sd-napas') {
        if (tap) cycle('zoom');
        else set('air', (y - 40) / 2);
        return;
      }
      if (id === 'sd-wujud') {
        if (tap) cycle('phase');
        else set('energy', (265 - y) / 22);
        return;
      }
      if (id === 'sd-cerna') {
        if (tap && x > 279) cycle('step');
        else choice('step', nearest(K.organs));
        return;
      }
      if (id === 'sd-sehat') {
        if (tap) cycle('step');
        else if (s.step === 'Gosok') {
          drag.scrub += Math.abs(x - drag.lastX);
          drag.lastX = x;
          cam.scrub = clamp(drag.scrub / 320, 0, 1);
          draw();
          if (cam.scrub >= 1) {
            cam.scrub = 0;
            set('step', 'Bilas');
          }
        }
        return;
      }
      if (id === 'sd-air') {
        choice(
          'stage',
          nearest([
            [82, 134],
            [210, 128],
            [228, 42],
            [398, 120],
            [416, 252],
            [286, 198],
            [86, 272],
          ]),
        );
        return;
      }
      if (id === 'sd-ekosistem') {
        set('step', 1 + Math.round((x - 70) / 120));
        return;
      }
      if (id === 'sd-indra') {
        if (tap && x < 307) {
          cam.example = !cam.example;
          draw();
        } else {
          cam.example = false;
          choice('sense', clamp(Math.round((y - 39) / 55), 0, 4));
        }
        return;
      }
      if (id === 'sd-budaya') {
        if (tap) {
          cam.lens = null;
          cycle('region');
        } else {
          cam.lens = [x, y];
          draw();
        }
        return;
      }
      if (id === 'sd-peta') {
        const pts = K.provinces.flatMap((a, i) =>
          a.map(([, lon, lat], j) => [(lon - 95) * 10 + 19, (6 - lat) * 10 + 51, i, j]),
        );
        const [, , i, j] = pts[nearest(pts)];
        cam.province = j;
        change({ region: lab.fields[0].options[i] }, 'pin');
        return;
      }
      if (id === 'sd-nilai') {
        const amount = drag.x < 175 ? 100 : drag.x < 325 ? 10 : 1;
        set('number', tap ? (s.number + amount) % 1000 : drag.base.number - Math.round(dy / 45) * amount);
        return;
      }
      if (id === 'paud-hitung') {
        if (tap) {
          if (y > 230) set('groups', (s.groups % 5) + 1);
          else set('count', (s.count % 20) + 1);
        }
        return;
      }
      if (id === 'paud-bentuk') {
        if (y > 143) choice('piece', clamp(Math.round((x - 50) / 80), 0, 5));
        else if (tap) cycle('pattern');
        return;
      }
      if (id === 'paud-jam') {
        if (tap) set('hour', (s.hour + (x > 285 ? 12 : 1)) % 24);
        else
          set(
            'hour',
            (Math.round(((Math.atan2(x - 149, 148 - y) / Math.PI) * 6 + 12) % 12) % 12) +
              (s.hour >= 12 ? 12 : 0),
          );
        return;
      }
      if (photo) {
        const k = drag.y < 142 ? 'light' : 'water';
        set(k, tap ? (s[k] + 1) % 11 : drag.base[k] - dy / 13);
        return;
      }
      if (id === 'paud-tanaman') {
        if (id === 'paud-tanaman' && drag.x > 150 && drag.x < 352)
          set('day', tap ? (s.day + 1) % 31 : drag.base.day + dx / 8);
        else {
          const k = drag.x < 250 ? 'water' : 'light';
          set(k, tap ? (s[k] + 1) % 11 : (265 - y) / 22);
        }
        return;
      }
      if (id === 'sd-magnet' && tap) {
        cycle('poles');
        return;
      }
      if (id === 'paud-magnet' && tap && x > 250) {
        cycle('item');
        return;
      }
      if (id === 'sd-takaran' && tap && x > 330) {
        set('volume', s.volume + s.spoon);
        return;
      }
      if (id === 'smp-bunyi') {
        if (tap) startRun();
        else
          change(
            { frequency: 100 + ((x - 47) / 406) * 900, amplitude: Math.abs(146 - y) / 0.82 },
            'frequency',
          );
        return;
      }
      if (id === 'smp-tuas') {
        if (!tap && drag.y < 138 && Math.abs(dy) > Math.abs(dx)) {
          const k = drag.x < 250 ? 'load' : 'force';
          set(k, drag.base[k] - dy / 8);
        } else set('pivot', (x - 60) / 38);
        return;
      }
      if (id === 'smp-jantung') {
        if (isOpenHeart()) {
          if (tap) {
            cam.part = K.heartHit(cam, x, y) || null;
            sync();
          }
          return;
        }
        if (tap && x < 245) {
          const n = performance.now(),
            gap = n - previousBeat;
          previousBeat = n;
          set('bpm', gap > 300 && gap < 1350 ? 60000 / gap : s.bpm >= 165 ? 60 : s.bpm + 10);
        } else set('bpm', 50 + ((210 - y) * 130) / 140);
        return;
      }
      if (id === 'smp-energi') {
        const value = clamp((x - 212) / K.energyScale, 0, 500);
        set(drag.y < 154 ? 'input' : 'output', Math.round(value / 5) * 5);
        return;
      }
      if (ohm) {
        const m = K.ohmState(s);
        if (drag.x < 105) {
          if (!tap) cam.dragging = 'voltage';
          if (tap) {
            cam.probe = 'voltage';
            context();
            draw();
          } else set('voltage', drag.base.voltage + Math.round((drag.y - y) / 5));
        } else if (drag.y > 229) {
          cam.probe = 'meter';
          context();
          draw();
        } else {
          const part = m.parts[m.series ? Number(drag.x > 277) : m.parallel ? Number(drag.y > 125) : 0];
          if (tap) {
            cam.probe = part.key;
            context();
            draw();
          } else {
            cam.dragging = part.key;
            set(part.key, drag.base[part.key] + Math.round((x - drag.x) / 2.8));
          }
        }
        return;
      }
      if (id === 'smp-asam-basa') {
        if (y > 210) set('ph', (x - 54) / 28);
        else if (tap) set('drop', (s.drop + 1) % 6);
        return;
      }
      if (id === 'smp-forensik-detektif') {
        if (tap && x > 360) {
          cycle('clue');
          return;
        }
        if (s.clue === 'Massa') set('mass', (265 - y) / 1.15);
        if (s.clue === 'Volume') set('volume', (251 - y) / 2.09);
        if (s.clue === 'Noda') set('ph', (x - 54) / 28);
        if (s.clue === 'Waktu') set('minute', Math.round(dialAngle(x, y)) % 60);
        return;
      }
      if (id === 'smp-aljabar') {
        set('x', tap ? s.x + (x > 250 ? 1 : -1) : drag.base.x + dx / 25);
        return;
      }
      if (id === 'smp-optik') {
        if (s.mode.startsWith('Lensa') && drag.x > 260) set('focus', Math.abs(x - 250));
        else
          set(
            'angle',
            s.mode === 'Cermin datar'
              ? (Math.atan2(Math.abs(x - 250), Math.max(1, 220 - y)) * 180) / Math.PI
              : s.mode === 'Prisma'
                ? y - 110
                : (Math.abs(y - 150) - 15) / 0.52,
          );
        return;
      }
      if (id === 'smp-koordinat') {
        change({ x: (x - 250) / 24, y: (150 - y) / 24 }, 'x');
        return;
      }
      if (id === 'smp-statistik') set('abcde'[clamp(Math.round((x - 76) / 87), 0, 4)], (246 - y) / 10);
      if (id === 'smp-suhu') set('temp', (229 - y) / 0.94 - 50);
      if (id === 'sd-takaran') set('volume', (256 - y) / 0.212);
      if (id.endsWith('-magnet')) set('distance', Math.max(0, (Math.abs(x - 250) - 42) * 1.45));
      if (id === 'paud-cat') set('mix', (x - 110) / 2.8);
      if (id === 'paud-warna') {
        const k = drag.y > 179 ? 'b' : drag.x < 250 ? 'r' : 'g';
        set(k, tap ? (s[k] === 255 ? 0 : 255) : drag.base[k] - dy * 1.8);
      }
      if (!tap) return;
      if (id === 'sd-gizi') {
        const a = (Math.atan2(y - 145, x - 207) + 2.5 * Math.PI) % (2 * Math.PI);
        if (Math.hypot(y - 145, x - 207) < 130)
          cycle(
            a < (2 * Math.PI) / 3
              ? 'staple'
              : a < Math.PI
                ? 'protein'
                : a < (5 * Math.PI) / 3
                  ? 'veg'
                  : 'fruit',
          );
      }
      if (id === 'sd-pecahan')
        set(
          'taken',
          Math.floor(
            (((Math.atan2(y - 145, x - 250) + 2.5 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * s.parts,
          ) + 1,
        );
      if (id === 'paud-timbang') {
        const k = x < 250 ? 'left' : 'right';
        set(k, (s[k] + 1) % 6);
      }
      if (id === 'smp-peluang') startRun();
    }
    on(canvas, 'pointermove', (e) => {
      if (!pointers.has(e.pointerId) || !drag) return;
      const [x, y] = pos(e);
      pointers.set(e.pointerId, [x, y]);
      if (pinch && pointers.size >= 2) {
        cam.zoom = clamp((pinch.zoom * spread()) / pinch.spread, 0.55, 3);
        drag.moved = true;
        draw();
        return;
      }
      if (Math.hypot(x - drag.x, y - drag.y) > 3) drag.moved = true;
      if (drag.moved) interact(x, y, false);
    });
    function release(e) {
      if (!pointers.delete(e.pointerId)) return;
      if (ohm && cam.dragging) {
        cam.dragging = null;
        draw();
      }
      if (cam.wire) {
        const [x, y] = cam.wire;
        cam.wire = null;
        if (e.type === 'pointerup')
          change({ power: Math.hypot(x - 285, y - 235) < 46 ? 'Tutup' : 'Buka' }, 'power');
        else draw();
      }
      if (drag && e.type === 'pointerup' && !pinch) {
        const [x, y] = pos(e);
        if (!drag.moved) interact(x, y, true);
        else if (id === 'paud-timbang' && drag.x < 250 !== x < 250) {
          const d = x < 250 ? 1 : -1;
          if (s.left + d >= 0 && s.right - d >= 0 && s.left + d <= 5 && s.right - d <= 5)
            change({ left: s.left + d, right: s.right - d }, 'left');
        }
      }
      drag = null;
      pinch = null;
    }
    on(canvas, 'pointerup', release);
    on(canvas, 'pointercancel', release);
    on(canvas, 'lostpointercapture', release);
    welcome();
    sync();
    schedule();
    const api = {
      get,
      set(patch) {
        if (gone) return;
        run = null;
        change(patch, 'external', false);
      },
      feedback(ok, message) {
        if (gone) return;
        say(message || (ok ? 'Berhasil!' : 'Coba lagi, yuk.'), ok);
        if (ok) {
          sound(660);
          if (id === 'smp-forensik-detektif') {
            ripple(250, 144, true);
            if (!reduced() && !paused)
              canvas.animate(
                [
                  { filter: 'brightness(1)' },
                  { filter: 'brightness(1.15) saturate(1.5)' },
                  { filter: 'brightness(1)' },
                ],
                { duration: 450 },
              );
          }
        }
      },
      destroy() {
        if (gone) return;
        gone = true;
        cancelAnimationFrame(raf);
        obs.disconnect();
        audio?.close().catch(() => {});
        end();
      },
    };
    instances.set(host, api);
    return api;
  };
})();
