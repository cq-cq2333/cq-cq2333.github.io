const app = document.getElementById("app");
const paths = {
  book: '<path d="M3 5c3-1 6-.6 9 1 3-1.6 6-2 9-1v14c-3-1-6-.6-9 1-3-1.6-6-2-9-1zM12 6v14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
  folder: '<path d="M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>'
};
function icon(id) { return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>'; }
function esc(value) { return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
const diagrams = {
  ethics: '<path d="M90 28v71m-25 4h50M42 45l91-17M50 44L31 77h38L50 44zm72-13-19 33h38l-19-33z"/><path d="M31 77q19 18 38 0m34-13q19 18 38 0"/><circle cx="90" cy="35" r="6"/>',
  accounting: '<g transform="rotate(-12 88 60)"><rect x="39" y="22" width="98" height="79" rx="5"/><path d="M47 42h82M47 60h82M47 80h82"/><g fill="var(--tint)"><rect x="55" y="36" width="9" height="13" rx="3"/><rect x="66" y="36" width="9" height="13" rx="3"/><rect x="107" y="36" width="9" height="13" rx="3"/><rect x="57" y="54" width="9" height="13" rx="3"/><rect x="95" y="54" width="9" height="13" rx="3"/><rect x="106" y="54" width="9" height="13" rx="3"/><rect x="62" y="74" width="9" height="13" rx="3"/><rect x="73" y="74" width="9" height="13" rx="3"/><rect x="84" y="74" width="9" height="13" rx="3"/></g></g>',
  database: '<g transform="rotate(-10 90 60)"><ellipse cx="90" cy="31" rx="41" ry="14"/><path d="M49 31v51c0 19 82 19 82 0V31M49 48c0 19 82 19 82 0M49 65c0 19 82 19 82 0"/><path d="m59 45 6 2m-6 15 6 2m-6 15 6 2"/></g>',
  analysis: '<path d="m35 86 53 18 57-32M46 83V66l13 4v17zm27 9V57l13 4v36zm28-3V47l13-7v42zm24-14V32l12-6v42zM39 53l27-12 17 6 45-30"/>',
  finance: '<g transform="rotate(-17 90 60)"><ellipse cx="74" cy="70" rx="35" ry="13"/><path d="M39 70v13c0 17 70 17 70 0V70m-70 7c0 17 70 17 70 0"/><circle cx="110" cy="48" r="31" fill="var(--tint)"/><circle cx="110" cy="48" r="24"/><path d="m110 32 11 17-11 13-11-13zm-11 17 11 4 11-4"/></g>'
};
function diagram(c){return '<svg class="diagram" aria-hidden="true" viewBox="0 0 175 120" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+diagrams[c.art]+'</svg>';}
const courseHref = c => '#/course/'+c.code;
const year = 2026;
function localDay(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function daysLeft(c){return Math.round((Date.parse(year+'-12-'+c.day+'T00:00:00Z')-Date.parse(localDay()+'T00:00:00Z'))/86400000);}
function hero(){
  const c = courses.find(item => Date.parse(year+'-12-'+item.day+'T'+item.time.split('–')[1]+':00+08:00') >= Date.now());
  if(!c) return '';
  const days = daysLeft(c);
  return '<a class="ticket" href="'+courseHref(c)+'"><div class="ticket-main"><span class="ticket-label">'+icon('calendar')+' 下一场考试</span><h2>'+c.name+'</h2><div class="ticket-meta"><b>'+c.code+'</b><span>'+icon('clock')+c.time+'</span></div></div><div class="stub"><div class="stub-date">'+c.day+'<small>DEC</small></div><span>'+(days===0?'今天考试':'距考试 '+days+' 天')+'</span></div></a>';
}
function card(c){
  return '<a class="card '+c.art+'" href="'+courseHref(c)+'"><div class="cover"><span class="course-code">'+c.code+'</span>'+diagram(c)+'</div><div class="card-info"><h3>'+c.name+'</h3><p lang="en">'+c.english+'</p><div class="card-foot"><span>'+icon('calendar')+'12 月 '+c.day+' 日</span><span>'+icon('book')+c.lessons.length+' 节</span></div></div></a>';
}
function overview(){return '<div class="page-title"><h1>期末复习台</h1><span class="edition">十二月考季</span></div>'+hero()+'<div class="section-heading"><h2>我的课程 <small>5</small></h2><span>按考试日期排列</span></div><div class="cards">'+courses.map(card).join('')+'</div>';}
function schedule(){return '<div class="page-title"><h1>考试日程</h1><span class="edition">2026 年 12 月</span></div><div class="schedule">'+courses.map(c=>'<article class="exam-row '+c.art+'"><div class="exam-date"><small>DEC</small><strong>'+c.day+'</strong></div><div class="exam-content"><a href="'+courseHref(c)+'">'+c.name+'</a><span class="code-inline">'+c.code+'</span><p>'+icon('clock')+c.time+'</p></div></article>').join('')+'</div>';}
function coursePage(c){
  const lessons=c.lessons;
  const crumb='<div class="crumb"><a href="#/">我的课程</a><span>/</span><a href="'+courseHref(c)+'">'+c.code+'</a></div>';
  const head='<div class="course-head '+c.art+'"><div><span class="course-code">'+c.code+'</span><h1>'+c.name+'</h1><p lang="en">'+c.english+'</p></div>'+diagram(c)+'</div>';
  if(!lessons.length) return crumb+head+'<div class="section-heading"><h2>章节目录 <small>0</small></h2><a href="#/schedule">考试日程</a></div><div class="empty">'+icon('folder')+'<h3>复习页待添加</h3><p>收到这门课的 HTML 资料后，各节复习页会按顺序列在这里。</p></div>';
  const links = lessons.map(lesson =>
    '<a href="'+esc(lesson.file)+'">'+icon('book')+'<span>'+esc(lesson.title)+'</span></a>'
  ).join('');
  return crumb+head+'<div class="section-heading"><h2>章节目录 <small>'+lessons.length+'</small></h2></div><nav class="lesson-list" aria-label="章节目录">'+links+'</nav>';
}
function render(event){
  const route=location.hash.slice(1).split('/').filter(Boolean);
  const c=route[0]==='course' && courses.find(item=>item.code===route[1]);
  const scheduleView=route[0]==='schedule';
  const oldChapter = c && c.lessons[Number(route[2])-1];
  if (oldChapter) {
    location.replace(oldChapter.file);
    return;
  }
  app.innerHTML=c?coursePage(c):scheduleView?schedule():overview();
  document.title=(c?c.name+' · ':scheduleView?'考试日程 · ':'')+'期末复习台';
  document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===(scheduleView?'schedule':'home'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(event){window.scrollTo(0,0);app.focus({preventScroll:true});}
}
window.addEventListener('hashchange',render);
render();