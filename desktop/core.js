function globalThisProject(){return p}
function generate(p=globalThisProject()){
const css=`.bv{--bg:${p.bg};--fg:${p.ink};--a:${p.accent};--btn:${lum(p.accent)>.179?'#000':'#fff'};font:18px/1.55 "${p.font}",sans-serif;background:var(--bg);color:var(--fg);overflow-wrap:anywhere}
.bv *{box-sizing:border-box}.bv :where(section,footer){padding:var(--pad) 7%;border-bottom:1px solid color-mix(in srgb,currentColor 18%,transparent)}.bv h1,.bv h2{line-height:1.02;font-weight:500;letter-spacing:-.045em;margin:.35em 0;text-wrap:balance}.bv h1{font-size:clamp(40px,6.8vw,108px)}.bv h2,.bv summary{font-size:clamp(28px,4vw,58px)}.bv p{white-space:pre-line;max-width:65ch}.bv small,.bv .btn,.bv .items{font:600 15px/1.5 Arial}.bv small{letter-spacing:.12em;text-transform:uppercase}.bv small:before{content:"";display:inline-block;background:var(--a);width:13px;height:13px;border-radius:50%;margin-right:10px}.bv .items{display:flex;flex-wrap:wrap;gap:18px;list-style:none;padding:0}.bv .items li{flex:1 1 145px;border-top:3px solid var(--a);padding-top:16px}.bv img,.bv svg{width:100%;max-height:75vh;object-fit:contain}.bv a{color:inherit}.bv .btn{display:inline-block;text-decoration:none;padding:14px 23px;background:var(--a);color:var(--btn);border-radius:32px}.bv summary{cursor:pointer}.bv .l1{text-align:center}.bv .l1 p{margin-inline:auto}.bv .l3{border:1px solid currentColor;margin:3%;border-radius:18px}.bv .l4{background:var(--fg);color:var(--bg)}.bv .l5{border-left:9px solid var(--a);font-style:italic}.bv .l5 :is(h1,h2){text-transform:uppercase}.bv blockquote{margin:1em 0;font-size:1.25em}.bv .links{display:grid;gap:12px}
@media(min-width:680px){.bv .l2,.bv .hero.l0:has(svg,img){display:grid;grid-template-columns:1fr 1fr;gap:5%;align-items:center}.bv .l2>*,.bv .hero>*{min-width:0}.bv .l2:has(img,svg) .content{order:2}.bv .l2 h1,.bv .hero.l0:has(svg,img) h1{font-size:clamp(40px,5.7vw,104px)}}
@media(prefers-reduced-motion:no-preference){.bv .m1{animation:bvFade .55s}.bv .m2{animation:bvUp .6s}.bv .m3{animation:bvSlide .6s}}
@keyframes bvFade{from{opacity:0}}@keyframes bvUp{from{transform:translateY(18px);opacity:0}}@keyframes bvSlide{from{transform:translateX(-18px);opacity:0}}
${safeCSS(p.css)}`
const html='<div class="bv">'+p.blocks.map((b,i)=>{
let t=E(b.title),text=E(b.body),hero=b.type==='Capa',tag=b.type==='Rodapé'?'footer':'section',h=hero?'h1':'h2',lines=b.body.split('\n').map(x=>x.trim()).filter(Boolean)
let heading=(hero?'<small>'+E(p.name)+'</small>':'')+'<'+h+'>'+(b.icon?'<span aria-hidden="true">'+b.icon+' </span>':'')+t+'</'+h+'>'
let body='<p>'+text+'</p>'
if(['Serviços','Benefícios','Processo','Planos','Agenda','Horários'].includes(b.type))body='<ul class="items">'+lines.map((s,j)=>'<li>'+(b.type==='Processo'?j+1+'. ':'')+E(s)+'</li>').join('')+'</ul>'
if(b.type==='Links')body='<div class="links">'+lines.map(s=>{let [n,l]=s.split('|').map(z=>z.trim());return url(l||'')?'<a href="'+E(l)+'">'+E(n)+'</a>':E(n)}).join('')+'</div>'
if(b.type==='Perguntas'){body='<details><summary>'+t+'</summary>'+body+'</details>';heading=''}
if(b.type==='Depoimento')body='<blockquote>'+text+'</blockquote>'
if(b.type==='HTML')body=clean(b.body)
let href=b.type==='Contato'?(validPhone(b)?'https://wa.me/'+phone(b):''):url(b.link)
if(href&&b.button.trim())body+='<a class="btn" href="'+E(href)+'">'+E(b.button)+'</a>'
if(p.inquiry&&b.type==='Contato'&&validPhone(b))body+=requestForm(b)
let media=b.photo?'<img loading="'+(hero?'eager':'lazy')+'" alt="'+E(b.alt)+'" src="'+b.photo+'">':hero&&b.art?art:''
let content=b.layout===2&&!media?'<div>'+heading+'</div><div>'+body+'</div>':'<div class="content">'+heading+body+'</div>'+media
return '<'+tag+' class="'+(hero?'hero ':'')+'l'+b.layout+' m'+b.motion+'" style="--pad:'+b.pad+'vw">'+content+'</'+tag+'>'}).join('\n')+'</div>'
let full='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+E(p.description)+'"><title>'+E(p.seo||p.name)+'</title><style>body{margin:0}'+css+'</style></head><body>'+html+'</body></html>'
return {css,html,full}}
function audit(p=globalThisProject()){
let a=[],record=(id,s,i=-1)=>a.push([s,i,id]),warn=record,c=ratio(p.bg,p.ink)
if(c<4.5)warn('COLOR','Contraste de '+c.toFixed(2)+':1. Ajuste texto ou fundo até 4,5:1.')
if(!p.name.trim())warn('NAME','Informe o nome do negócio.')
if(!p.seo.trim()||p.seo.length>65)warn('SEO','SEO • Sugestão de título específico com até 65 caracteres.')
if(p.description.length<50||p.description.length>165)warn('DESC','SEO • Resuma a oferta em cerca de 50 a 165 caracteres.')
if(p.blocks.filter(b=>b.type==='Capa').length!==1)warn('HERO','Use uma única capa para ter um título principal.')
if(p.blocks[0]?.type!=='Capa')warn('FIRST','Considere iniciar com uma capa.')
if(!p.blocks.some(b=>b.type==='Contato'||b.link&&b.button))warn('CTA','Inclua um botão de contato ou uma ação principal.')
if(safeCSS(p.css)!==p.css)warn('CSS','CSS descartado. Remova links, importações, comentários e escapes.')
let titles=new Set(),bytes=0
p.blocks.forEach((b,i)=>{
let w=(id,s)=>record(id,s,i),t=b.title.trim().toLowerCase()
if(!t)w('TITLE','Preencha o título.')
if(titles.has(t))w('REPEAT','Título repetido. Diferencie as seções.')
titles.add(t)
if(b.photo&&!b.alt.trim())w('ALT','Descreva a foto para leitores de tela.')
if(b.photo.length>680000)w('IMAGE','Foto acima de aproximadamente 500 KB. Considere reduzi-la.')
bytes+=b.photo.length
if(b.type==='Portfólio'&&!b.photo)w('PORT','Inclua uma foto autorizada.')
if(b.type==='Contato'&&(!validPhone(b)||!b.button.trim()))w('PHONE','Botão inativo. Confira o WhatsApp com país e DDD e o rótulo.')
if(b.type!=='Contato'&&(b.link||b.button)&&(!url(b.link)||!b.button.trim()))w('LINK','Botão incompleto. Use URL completa e rótulo.')
if(b.type==='Links'&&b.body.split('\n').some(x=>x.trim()&&(!url(x.split('|')[1]?.trim()||'')||!x.split('|')[0].trim())))w('LINKS','Revise os links no formato Nome | https://site.com.')
if(!b.body.trim()&&!['Capa','Rodapé','Portfólio','Contato'].includes(b.type))w('BODY','Preencha o conteúdo da seção.')
if(b.type==='Rodapé'&&i!==p.blocks.length-1)w('FOOT','Mova o rodapé para o fim.')
if(b.type==='HTML'&&clean(b.body)!==b.body)w('HTML','O HTML foi normalizado. Confira a prévia antes de exportar.')
if(b.title===groups[b.type][0]&&['Capa','Rodapé','Sobre'].includes(b.type))w('SAMPLE','Confira se o texto de exemplo foi substituído.')
})
if(bytes>3000000)warn('WEIGHT','As imagens incorporadas passam de 3 MB. Revise o peso.')
extraChecks(p,record)
return a}
