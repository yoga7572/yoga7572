import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {execFileSync} from 'node:child_process';
const get=url=>execFileSync('curl',['-fsSL','--max-time','35','--retry','3',url],{encoding:'utf8',maxBuffer:5000000});
const html=get('https://github.com/users/yoga7572/contributions');
const prs=JSON.parse(execFileSync('gh',['api','search/issues?q=author:yoga7572+is:pr+is:public&sort=created&per_page=1']));
const tips=new Map(Array.from(html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on/g),m=>[m[1],Number(m[2].replaceAll(',',''))||0]));
const days=Array.from(html.matchAll(/data-date="([\d-]+)" id="(contribution-day-component-(\d+)-(\d+))" data-level="(\d)"/g),m=>({date:m[1],row:+m[3],col:+m[4],level:+m[5],n:tips.get(m[2])})).sort((a,b)=>a.date.localeCompare(b.date));
const total=days.reduce((s,d)=>s+d.n,0),active=days.filter(d=>d.n).length;
if(days.length<360||!Number.isInteger(total)||total!==Number(html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)/)?.[1].replaceAll(',',''))||prs.incomplete_results||!Number.isInteger(prs.total_count)) throw Error('Incomplete GitHub snapshot');
const latest=prs.items[0].html_url.match(/^https:\/\/github.com\/[\w.-]+\/([\w.-]+)\/pull\/(\d+)$/);
console.log(days.length,days.at(-1).date,total,active,prs.total_count);
const frames=JSON.parse(read('studio/frames.json')),b64=p=>read('studio/'+p).toString('base64');
const fonts=['jersey-15','silkscreen'].map((f,i)=>'@font-face{font-family:f'+i+';src:url(data:font/woff2;base64,'+b64('fonts/'+f+'-latin.woff2')+') format("woff2")}').join('');
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ink='var(--i)',paper='var(--p)';
const box=(x,y,w,h,c=ink,s=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${ink}" stroke-width="${s}"/>`;
const txt=(x,y,t,size=18,f=1,c=ink,a='start')=>`<text x="${x}" y="${y}" font-family="f${f},monospace" font-size="${size}" fill="${c}" text-anchor="${a}">${t}</text>`;
const group=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const anim=(cl,body)=>`<g class="${cl}">${body}</g>`;
const sprite=rows=>['#','o'].map((v,i)=>`<path fill="${i?paper:ink}" d="${rows.map((row,y)=>[...row].map((k,x)=>k===v?`M${x} ${y}h1v1h-1Z`:'').join('')).join('')}"/>`).join('');
const star=box(-1,-5,2,10)+box(-5,-1,10,2);
const pine=sprite(['....#....','...###...','..##o##..','...###...','..#####..','.##oo###.','..#####..','.#######.','#########','....#....','....#....']);
const house=sprite(['...........##...','......##...##...','.....####..##...','....##oo##.##...','...##oooo####...','..##oooooo###...','.##ooo##ooo##...','##oooo##oooo##..','.#oooooooooo#...','.#o###oo###o#...','.#o#o#oo#o#o#...','.#o###oo###o#...','.#oooooo###o#...','##############..']);
const cloud=sprite(['....#####.....','...#ooooo#....','..#ooooooo###.','.##oooooooooo#','#oooooooooooo#','##############']);
const sheep=sprite(['..##.###..','.#oo#ooo#.','#oooooooo#','#oo##oo###','.##o####..','..#..#....']);
function save(name,h,body,dark=false){
 const colors=dark?'--i:#f0f6fc;--p:#0d1117':'--i:#171717;--p:#fff';
 write('art/'+name+(dark?'-night':'')+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="840" height="${h}" viewBox="0 0 840 ${h}">
<style>${fonts}
:root{${colors}}rect,path{shape-rendering:crispEdges}
.walk{animation:walk 19s steps(244) infinite alternate}.one,.two{animation:step .52s steps(1) infinite}.two{animation-delay:-.26s}
@keyframes walk{to{transform:translateX(488px)}}@keyframes step{50%{opacity:0}}
.float{animation:float 8s steps(14) infinite alternate}@keyframes float{to{transform:translateX(28px)}}
.snow{animation:snow 5s steps(36) infinite}@keyframes snow{from{transform:translateY(-72px)}to{transform:translateY(0)}}
.blink{animation:blink 5s steps(1) infinite}@keyframes blink{0%,46%,50%{opacity:0}47%,49%{opacity:1}}
.pulse{animation:pulse 2.6s steps(4) infinite alternate}@keyframes pulse{to{opacity:.24}}
.bob{animation:bob 1.6s steps(2) infinite alternate}@keyframes bob{to{transform:translateY(-4px)}}
.scan{animation:scan 24s steps(52) infinite}@keyframes scan{to{transform:translateX(780px)}}
@media(prefers-reduced-motion:reduce){g{animation:none!important}.two,.blink,.scan{opacity:0}.walk{transform:translateX(228px)}}
</style>${box(0,0,840,h,paper)}${body}</svg>\n`);
}
function header(n,title,right){return box(2,2,836,36)+txt(16,27,n+' / '+title,19,1,paper)+txt(820,27,right,17,1,paper,'end')}
for(const night of [false,true]){
 const portrait=box(32,89,164,186)+box(26,83,164,186,paper,3)+box(26,83,164,26)+txt(37,102,'Little lamb',16,1,paper)+box(28,109,160,158,'white')+
 group(30,110,'<image width="156" height="156" xlink:href="data:image/png;base64,'+b64('lamb.png')+'"/>'+anim('blink',[60,97].map(x=>box(x-8,80,17,20,'white')+box(x-7,91,14,3,'black')).join('')),156/160);
 const orb=night?['...####..','..###....','.###.....','###......','###......','####....#','.####..##','..######.','...####..']:['....#....','.#.....#.','...###...','..#####..','#.#####.#','..#####..','...###...','.#.....#.','....#....'];
 const sky=group(762,282,sprite(orb),4)+anim('snow',many(3,j=>many(26,i=>box((i*137+13)%832,275+j*72+(i*i*13)%71,2,2))))+
 anim('float',group(48,300,cloud,3)+group(546,290,cloud,2))+
 many(7,i=>group(163+i*81,300+i*13%31,anim('pulse',star)))+
 group(690,320,house,5)+group(776,324,pine,6)+group(658,346,pine,4)+group(8,324,pine,6)+group(64,346,pine,4)+group(123,366,sheep,4)+
 group(166,322,anim('walk',group(0,0,anim('one',sprite(frames[0]))+anim('two',sprite(frames[1]))+box(5,8,1,1)+box(8,8,1,1),4)));
 const landscape='<clipPath id="sky"><rect y="280" width="840" height="110"/></clipPath><g clip-path="url(#sky)">'+sky+'</g>';
 save('home',407,txt(4,32,'YOGA7572',25)+txt(833,32,night?'Night shift  /  Enter site >':'Day shift  /  Enter site >',17,1,ink,'end')+box(2,50,836,3)+portrait+txt(233,105,'A personal index',18)+txt(229,178,"Hi, I'm Lamb.",82,0)+txt(234,218,'AI tools, API gateways and tiny games.',23,2)+txt(234,256,'你好，我是小羊。写工具，也造一些好玩的东西。',22,2)+landscape+box(2,390,836,3)+many(42,i=>box(2+20*i,392,2,i%5?4:10)),night);
 const chart=days.map(d=>`<g opacity="${[.095,.34,.55,.78,1][d.level]}">${box(23+d.col*15,150+d.row*15,12,12)}</g>`).join('');
 const months=days.filter(d=>d.date.endsWith('-01')&&d.col<52).map(d=>txt(23+d.col*15,139,new Date(d.date).toLocaleString('en-US',{month:'short',timeZone:'UTC'}),15)).join('');
 const metrics=[[total.toLocaleString('en-US'),'Contributions'],[active,'Active days'],[prs.total_count,'Public PRs *']].map(([v,k],i)=>txt(23+i*277,94,v,47,0)+txt(27+i*277+String(v).length*20+6,91,k,15)).join('');
 save('garden',320,box(3,3,834,313,paper,3)+header('01','Activity',days.at(-1).date)+metrics+months+chart+anim('scan',box(23,148,2,108))+txt(23,290,'Latest PR',16)+txt(165,292,latest[1]+' #'+latest[2],25,2)+txt(815,291,'* All time',15,1,ink,'end'),night);
}
const projects=[
 ['magpie','12.18','Magpie','追踪主会话和子代理的用量','...##......|..####.....|..#o###....|..#######..|...#####...|..##oo###..|.##oooo###.|###ooo##..#|#.#####....|...#.#.....|..##.##....'],
 ['otter','12.03','Otter Dash','和水獭一起冲过急流','.##....##..|##########.|#oo####oo#.|##oooooo##.|#o#oooo#o#.|#ooo##ooo#.|.#oooooo#..|..######...|##oo##oo##.|..##..##...'],
 ['proxy','11.09','Midjourney Proxy','让参数值保留连字符','....###....|...#ooo#...|..#o#o#o#..|.#ooooooo#.|###########|#oo#ooo#oo#|.#########.|....###....|...#.#.#...|..#..#..#..'],
 ['mesh','10.07','SimReady Fixup','把三维网格送进模拟器','.....#.....|...##o##...|.##ooooo##.|#ooooooooo#|###ooooo###|#o###o###o#|#ooo###ooo#|#oooo#oooo#|.##oo#oo##.|...#####...|.....#.....']
];
for(const night of [false,true]){
 save('chapters',42,header('02','Chapters','2026  /  Selected work'),night);
 projects.forEach(([key,date,title,note,icon],i)=>{
  const line=box(69,0,2,52)+box(69,52,2,i===3?0:52)+box(63,46,14,14,paper,3)+anim('pulse',box(67,50,6,6));
  save(key,104,line+txt(99,60,date,20)+group(208,31,anim('bob',sprite(icon.split('|'))),4)+txt(284,47,title,38,0)+txt(285,82,note,22,2)+txt(815,62,'>',28,1,ink,'end')+box(96,102,740,1),night);
 });
 save('end',84,box(2,12,836,2)+group(16,33,anim('bob',sheep),4)+txt(80,55,'Little Lamb',21)+txt(818,55,'Visit the pixel site >',19,1,ink,'end'),night);
}
