'use strict';

const menu = {
  ids: ['ID Sheet', 'id-sheet', 'Excel lost a few digits', '编号被 Excel 改了', 'CSV / XLSX'],
  zip: ['ZipName Lab', 'zip-name-lab', 'ZIP names look broken', 'ZIP 文件名乱码', 'ZIP / UTF-8'],
  photos: ['Photo Transfer Check', 'photo-transfer-check', 'Is the backup complete?', '备份里少了文件？', 'JPG / HEIC / MOV'],
  cuts: ['CueRebase', 'cuerebase', 'Notes follow an old cut', '剪辑改版后批注错位', 'CSV / SRT / VTT'],
  git: ['Hunkleft', 'hunkleft', 'Part of a patch landed', 'Git 只合入部分改动', 'GIT / NODE.JS'],
  takeout: ['Takeout Part Map', 'takeout-part-map', 'Where is the photo’s JSON?', '照片的 JSON 在哪个包？', 'GOOGLE PHOTOS / ZIP']
};
const keys = Object.keys(menu);
const $ = id => document.getElementById(id);
const site = 'https://weiwwwwww.github.io/', github = 'https://github.com/weiwwwwww/';
const make = (tag, name, value) => {
  const n = document.createElement(tag);
  if (name) n.className = name;
  if (value != null) n.textContent = value;
  return n;
};
const box = (name, ...children) => {
  const n = make('div', name);
  n.append(...children);
  return n;
};
const code = v => make('code', '', v);
const tip = (a, b) => $('explain').textContent = t(a,b);
const head = (a, b) => $('title').textContent = t(a, b);
const span = (s, name) => make('span',name,s);
const label = (...ls) => box('row header', ...ls.map(s => span(s)));
let lang, page;
function t(en,zh) { return lang === 'zh' ? zh : en; }
const href = (id, l=lang) => '#' + l + '/' + id;

function control(list, initial, update, question) {
  const row = box('pick');
  row.setAttribute('role','group');
  row.setAttribute('aria-label',question);
  const buttons = list.map((title, i) => {
    const button = make('button', '', title);
    button.type = 'button';
    button.onclick = () => activate(i);
    row.append(button);
    return button;
  });
  function activate(index) {
    buttons.forEach((n, i) => n.setAttribute('aria-pressed',i === index ? 'true' : 'false'));
    update(index);
  }
  activate(initial);
  return row;
}

const flag = (name, ok) => span(name,ok ? 'tag ok' : 'tag warn');
function valueOf(v, changed=false) {
  if (!v) return span('—', 'empty');
  const a = code('');
  if (v.length===18) {
    a.append(v.slice(0,-3), make('mark',changed ? 'change' : '',v.slice(-3)));
  } else if (v==='000421') {
    a.append(make('mark','','000'),'421');
  } else a.textContent=v;
  return a;
}

function ids() {
  head('Same parcel, different ID?', '同一个包裹，编号变了？');
  const table=box('sheet ids'), rows=examples.rowPairs();
  function render(i) {
    table.replaceChildren(label(t('Row key','记录号'),t('Original','原表'), t('Returned','回传表')));
    for (const row of rows.filter(({kind})=>i===0?kind!=='same':true)) {
      const c=box('row',code(row.key),valueOf(row.a),valueOf(row.b,true));
      c.classList.add(row.kind);
      table.append(c);
    }
    const n=rows.filter(r=>r.kind!=='same').length;
    tip(n+' rows need a look. R-01 lost its leading zeros. R-02 still has 18 digits, but its last three changed. Match by key even when rows move.',
        n+' 条需要核对。R-01 丢了开头的零，R-02 仍有 18 位，末三位却变了。按记录号比对，行序打乱也能找到。');
  }
  const pick=control([t('Changes only','只看差异'), t('All five keys','全部 5 条')],0,render,t('Rows to display','显示范围'));
  $('desk').append(pick,table);
}

function zip() {
  head('One ZIP, two encodings', '同一个 ZIP，两种编码');
  const table=box('sheet zip');
  function render(choice) {
    table.replaceChildren(label(t('Decoder','解码方式'), t('Names in the archive','压缩包内的文件名')));
    examples.names.forEach((_,i)=>{
      const codec=choice===2?i:choice;
      const name=examples.decode(i,codec?'shift_jis':'gbk');
      const cell=code(name || t('Cannot decode','无法解码'));
      const line=box('row',code(codec?'Shift_JIS':'GBK'),cell);
      if (codec!==i || !name) line.classList.add('changed');
      table.append(line);
    });
    tip(...[
      ['GBK reads the first name. The second entry was written in Shift_JIS. Try “Per file” to decode each with its own settings.','GBK 能读出第一条。第二条来自日文系统，点「逐项选择」，看每行用合适的编码后是什么样。'],
      ['Shift_JIS works for the second entry. The first needs GBK. A single setting cannot recover both names.','Shift_JIS 能还原第二条，第一条需要 GBK。两条文件名不能套用同一种编码。'],
      ['Both names now read correctly. The byte 5C is part of 表 in Shift_JIS. Splitting the raw bytes on it would invent a folder.','两行都读通了。日文编码里，「表」的第二个字节是 5C。按这个字节先拆路径，会多出一个目录。']
    ][choice]);
    if(choice===2 && (!examples.decode(0,'gbk')||!examples.decode(1,'shift_jis'))) {
      tip('This browser lacks a required decoder. Try a recent Chrome, Edge, Firefox or Safari.','当前浏览器缺少所需解码器。请换用新版浏览器。');
    }
  }
  const pick=control(['GBK','Shift_JIS',t('Per file','逐项选择')],2,render,t('Try a decoder','试用解码方式'));
  const strip=box('byte',code('95 5C 8E 86'),span('→'),code('表紙'),span('Shift_JIS'));
  $('desk').append(pick,table,strip);
}

function photos() {
  head('Five files on both drives. All safe?', '两边各五个文件，就齐了吗？');
  const table=box('sheet photos');
  const status = {
    missing:['Missing','未找到'],different:['Changed','内容不同'], moved:['Renamed','已改名'], added:['Extra','多出']
  };
  function render(i) {
    const rows=examples.photos(i===1);
    table.replaceChildren(label(t('On the card','相机卡'),t('On the backup','备份盘'),t('Result','状态')));
    for (const {file,dest,kind} of rows.filter(row=>row.kind!=='same')) {
      table.append(box('row',code(file||'—'),code(dest||'—'),flag(t(...status[kind]),kind==='moved')));
    }
    tip(...(i===1?[
      'Sunset.JPG contains the original photo under a new name. The MOV is still missing. Two unchanged files are hidden.',
      'Sunset.JPG 是改过名的原照片，MOV 短片确实缺失。另有两个完全相同的文件已隐藏。'
    ]:[
      'Two names disappeared. Compare the sample contents to tell a rename from a missing file. Two exact matches are hidden.',
      '按原名找不到两个文件。切到「按内容」就能分清改名和漏拷。两个完全相同的文件已隐藏。'
    ]));
  }
  const pick=control([t('By path','按路径'),t('By content','按内容')],1,render,t('Compare files','核对方式'));
  $('desk').append(pick,table);
}

function cuts() {
  head('Where did the ferry shot go?', '那条渡轮批注去了哪里？');
  const times=[28250,25000,10050];
  const seconds=ms=>(ms/1000).toFixed(3)+' s';
  const panel=box('map');
  function render(i) {
    const result=examples.timeline(times[i]), n=result.dest.length;
    const source=box('time',span(t('Rough cut','粗剪版')),code(seconds(times[i])));
    const target=box('time bright',span(t('New cut','精剪版')),...result.dest.map(ms=>code(seconds(ms))));
    if(!n)target.append(code(t('Cut','已删去')));
    const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');
    arrow.setAttribute('viewBox','0 0 150 102');arrow.setAttribute('aria-hidden','true');
    for(const y of n===2?[30,79]:[56]) {
      const edge=document.createElementNS(arrow.namespaceURI,'path');
      edge.setAttribute('d','M0 54 C65 54 85 '+y+' 149 '+y);
      if(!n)edge.setAttribute('stroke-dasharray','7 9');
      arrow.append(edge);
    }
    panel.replaceChildren(box('flow',source,arrow,target),box('info',span(t('Source footage','对应原片')),code(seconds(result.source))));
    tip(...[
      ['The ferry returns in the recap. One comment at 28.250 s now points to two places. The full tool lets you keep either or both.','片尾回放又用了一次渡轮镜头。同一条批注有了两个落点，在工具里可选留一处或两处。'],
      ['This frame survived once. A single offset would send other notes to the wrong shots.','这一帧只保留了一次。给所有批注统一加减秒数，会把别的批注挪错地方。'],
      ['The frame was cut. Keep the comment for review instead of attaching it to a different shot.','这段画面在精剪版里删掉了。批注留待核对，避免误贴到另一个镜头。']
    ][i]);
  }
  const pick=control(times.map(seconds),0,render,t('Pick an old note','选择粗剪版批注'));
  $('desk').append(pick,panel);
}

function git() {
  head('Which edit still needs a patch?', '哪个改动还没进主分支？');
  const table=box('sheet git');
  const rows=examples.hunks();
  function render(i){
    table.replaceChildren(box('file',code('src/reader.ts'),span('topic → main')));
    for(const row of rows.filter(x=>!i||!x.found)) {
      const part=box('row',code('L'+row.line),box('codePair',code('topic  '+row.text),code('main   '+row.actual)),
        flag(row.found?t('Match','已匹配'):t('Review','待核对'),row.found));
      table.append(part);
    }
    tip('Line 7 matches. Line 23 on main still says “item 23”. The full local tool checks Git snapshots and shows nearby lines for review.',
        '第 7 行已匹配。主分支第 23 行仍是 item 23。命令行工具会比较本机 Git 快照，列出需要核对的上下文。');
  }
  const pick=control([t('Both edits','两个改动'),t('Needs review','只看待核对')],0,render,t('Filter edits','筛选改动'));
  $('desk').append(pick,table);
}
function takeout() {
  head('Same name and size. Same photo?', '名字和大小一样，照片也一样吗？');
  const view = box('beacons');
  function card(dark) {
    const tag = dark ? 'S2' : 'S1';
    const image = make('img');
    image.width=640;
    image.height=360;
    image.src='practice/'+(dark?'night':'day')+'.png';
    image.alt=dark?t('A lighthouse at night','夜晚的灯塔'):t('A lighthouse in daylight','白天的灯塔');
    const info=box('beaconInfo',
      box('beaconLine',make('strong','',tag+(dark?t(' · Night',' · 夜晚'):t(' · Day',' · 白天'))),
        code((dark?'22:15':'10:15')+' UTC')),
      box('beaconLine',code('Beacon.png'),span(t('9,860 bytes','9,860 字节'))),
      box('beaconLine',span(t('Picture ZIP','照片所在包')),code(dark?'2-001':'1-001')),
      box('beaconLine',span(t('JSON ZIP','JSON 所在包')),code(dark?'2-001':'1-002')));
    return box('beaconCard',image,info);
  }
  const options=control([t('Both','对照'),t('S1 only','只看 S1'),t('S2 only','只看 S2')],0,index=>{
    view.classList.toggle('one',index!==0);
    view.replaceChildren(...(index ? [card(index===2)] : [card(false),card(true)]));
    if (index===1) tip('The first series splits the photo and its JSON across two ZIPs. Keep parts 001 and 002 together.', '第一组照片在第 001 包，配套的 JSON 在第 002 包。核对时要一起选中这两个包。');
    else if (index===2) tip('The night photo and its JSON share one ZIP. The other series uses exactly the same paths.', '第二组的夜景和 JSON 在同一个包里。另一组也用了完全相同的路径。');
    else tip('These PNGs use different colors. Keep the two series separate. Try the exercise to find the JSON and spot a replacement.', '两张图的颜色不同。请把两个系列分开保存。用下面的练习包找出各自的 JSON，再查出被替换的照片。');
  },t('Choose the export series','选择导出系列'));
  $('desk').append(options,view);
}

const renderers = {ids,zip,photos,cuts,git,takeout};
function render() {
  const parts = location.hash.slice(1).split('/');
  const wanted = /^(en|zh)$/.test(parts[0]) ? parts[0] : /^zh/i.test(navigator.language) ? 'zh' : 'en';
  const id = keys.includes(parts[1]) ? parts[1] : 'ids';
  if (wanted===lang && id===page) return;
  const keepFocus = document.activeElement?.dataset?.page;
  lang=wanted;
  page=id;
  const zh = lang==='zh', index=keys.indexOf(page);
  const [name,slug,question,cn,format] = menu[page];
  const home=site+slug+'/';
  document.documentElement.lang=t('en','zh-CN');
  $('over').textContent=t('SIX FILE CHECKS','6 个文件核对工具');
  $('heading').textContent=t('What changed?', '文件哪里变了？');
  $('intro').textContent=t('Pick a problem and try the switches. The examples use invented data.','选个问题，动手切换看看。这里用的全是示例数据。');
  document.title=t(question,cn)+' · '+name;
  $('language').textContent=t('中文','English');
  $('language').lang=t('zh-CN','en');
  $('language').href=href(page,zh?'en':'zh');
  $('downloads').href=t('downloads/index.html','downloads/zh/index.html');
  $('downloads').textContent=t('Downloads ↓','离线下载 ↓');
  $('skip').textContent=t('Skip to example','跳到示例');
  $('choices').setAttribute('aria-label',t('Choose a problem','选择一个问题'));
  $('choices').replaceChildren();
  for (const [i,key] of keys.entries()) {
    const [title,,en,cn]=menu[key];
    const link=make('a');
    link.href=href(key);link.dataset.page=key;
    link.append(span('0'+(i+1),'num'),box('problem',make('strong','',t(en,cn)),span(title)),span('↗','arr'));
    link.lastChild.setAttribute('aria-hidden','true');
    if(key===page) link.setAttribute('aria-current','page');
    $('choices').append(link);
  }
  $('position').textContent='0'+(index+1)+'  /  '+name;
  $('format').textContent=format;
  $('desk').replaceChildren();
  renderers[page]();
  $('open').textContent=page==='takeout'?t('Try both checks →','用示例包练习 →'):
    page==='git'?t('Open Git report ↗','打开 Git 报告 ↗'):
    t('Open '+name+' ↗','打开'+({ids:'表格工具',zip:'文件名修复工具',cuts:'剪辑工具',photos:'照片核对工具'})[page]+' ↗');
  $('open').href=page==='takeout'?t('practice/index.html','practice/zh/index.html'):home+(page==='photos'?'#content':page==='ids'?'#'+lang+'/compare':'#'+lang);
  $('repo').textContent=t('View repository ↗','查看 GitHub 仓库 ↗');
  $('repo').href=github+slug;
  $('fine').textContent=t('This page uses sample data only. No file uploads or analytics scripts.', '本页只演示示例数据，不上传文件，不使用统计脚本。');
  $('more').href=href(keys[(index+1)%keys.length]);
  $('more').textContent=t('Next problem →','下一个问题 →');
  if(keepFocus) $('choices').querySelector('[data-page="'+keepFocus+'"]')?.focus({preventScroll:true});
}

function showExample(){
  $('example').focus({preventScroll:true});
  if(matchMedia('(max-width: 760px)').matches) $('example').scrollIntoView({block:'start'});
}
$('skip').onclick = e=>{e.preventDefault(); showExample()};
$('more').onclick = e=>{
  if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  location.hash=$('more').hash;
  render();showExample();
};
$('choices').addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  location.hash=link.hash;
  render();
  if(matchMedia('(max-width: 760px)').matches)showExample();
});
window.addEventListener('hashchange',render);
render();
