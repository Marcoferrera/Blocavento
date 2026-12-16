const checklist=[
 'Conferi oferta, preços, região e nome com o cliente',
 'Tenho autorização para imagens e depoimentos',
 'Testei cada contato e confirmei o destinatário',
 'Revisei em celular real, teclado e zoom de 200%',
 'O cliente aprovou esta versão e guardei o editável'
]
function publicationFiles(model){
 const full=generate(model).full
 const files={'index.html':full,'404.html':'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Página não encontrada</title><main style="font:20px system-ui;margin:12%"><h1>404</h1><p>Esta página não foi encontrada.</p><a href="/">Voltar ao início</a></main></html>',
 '_headers':"/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; img-src data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'\n"}
 const domain=model.origin||''
 if(domain){
 if(!validDomain(domain))throw Error('Confira o endereço HTTPS do site.')
 files['index.html']=full.replace('</head>','<link rel="canonical" href="'+domain+'/"><meta property="og:url" content="'+domain+'/"><meta property="og:title" content="'+E(model.seo||model.name)+'"></head>')
 files['robots.txt']='User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n'
 files['sitemap.xml']='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+domain+'/</loc></url></urlset>'
 }
 return files
}
function validDomain(x){return typeof x==='string'&&x.length<265&&/^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(x)}
function destinations(model){return [...parse(generate(model).html).querySelectorAll('a')].map(a=>[a.textContent.trim(),a.getAttribute('href')||''])}
function extraChecks(model,warn){
 for(const name of sampleBrands(model))warn('BRAND','Revise a marca de exemplo “'+name+'” nos textos e no título de busca.')
 for(const [label,href] of destinations(model)){
 try{
 let u=new URL(href)
 if(!label)warn('EMPTYLINK','Há um link sem texto visível.')
 if(u.username||u.password||!['https:','mailto:','tel:'].includes(u.protocol))warn('DEST','Use HTTPS sem credenciais ou um contato válido.')
 if(/(^|\.)(example\.(org|net|com)|localhost|invalid|test)$/.test(u.hostname)||u.hostname==='127.0.0.1')warn('DEMO','Substitua o endereço de demonstração pelo destino real.')
 if(u.protocol==='mailto:'&&!/^[^@]+@[^@]+\.[^@]+$/.test(u.pathname))warn('MAIL','Confira o e-mail de contato.')
 }catch{warn('DEST','Endereço inválido. Copie o link completo e teste no navegador.')}
 }
 if(!destinations(model).length)warn('NOACTION','Nenhum link ativo no resultado. Configure um contato ou botão.')
 if(new Blob([generate(model).full]).size>25*1024*1024)warn('LIMIT','Página acima de 25 MiB. Reduza as imagens antes de enviar.')
}
function launchDesk(){
 const links=sheets().flatMap(x=>destinations(chooseSheet(p,x.slug)).map(([a,b])=>[x.label+' • '+a,b])),done=p.checked||[]
 show(`<div class="desk"><small>ENTREGA • SITE ESTÁTICO</small><h2>${E(p.name)}</h2>
 <p>01 &nbsp; Defina o endereço público</p><form id="originForm"><label>Domínio opcional, sem caminho<input id="originUrl" placeholder="https://seusite.com.br" value="${E(p.origin||'')}"></label><button>Aplicar endereço</button> <span id="domainError" role="alert"></span></form>
 <small>${p.origin?'O ZIP incluirá URL canônica, sitemap e robots.txt.':'Deixe em branco se ainda não tiver domínio. Gere outro ZIP quando souber o endereço.'}</small>
 <p>02 &nbsp; Confira os destinos</p>${links.map(([a,b])=>'<div class="finding">'+E(a)+' → '+E(b)+'</div>').join('')||'Nenhum botão ativo.'}
 <p>03 &nbsp; Revisão manual · ${done.length}/5</p>
 ${checklist.map((s,i)=>'<label style="display:flex;gap:10px;padding:6px"><input style="width:auto" type="checkbox" '+(done.includes(i)?'checked':'')+' onchange="toggleReview('+i+',this.checked)">'+s+'</label>').join('')}
 <small>Alterar o site reinicia as confirmações. Este registro fica no projeto local.</small>
 <p>04 &nbsp; Verifique e publique</p><button class="primary" onclick="preparePages()">Verificar pacote Pages</button> <button onclick="sourceView()">Ver código</button> <button onclick="mentor('cloudflare')">Como publicar?</button>
 <div id="deliveryResult" aria-live="polite"></div></div>`)
 $('#originForm').onsubmit=e=>{
 e.preventDefault()
 let v=$('#originUrl').value.trim().toLowerCase().replace(/\/$/,'')
 if(v&&!validDomain(v))return $('#domainError').textContent='Use https:// e apenas o domínio.'
 if(v!==(p.origin||''))commit(()=>p.origin=v)
 launchDesk()
 }
}
function toggleReview(i,on){
 const next=new Set(p.checked||[])
 if(on)next.add(i);else next.delete(i)
 p={...p,checked:[...next]};persist();launchDesk()
}
async function preparePages(){
 const out=$('#deliveryResult'),model=structuredClone(p)
 if($('#originUrl').value!==(p.origin||''))return out.textContent='Aplique o endereço antes de verificar.'
 out.textContent='Testando o site…'
 try{
 const {report:r}=await wholeCheck(model)
 if(!out.isConnected)return
 const files=completePages(model),data=zip(files)
 const report={...r,sha256:await fingerprint(data),htmlBytes:new Blob(Object.entries(files).filter(([name])=>name.endsWith('.html')).map(([,v])=>v)).size,files:Object.keys(files),manual:checklist.map((task,i)=>({task,done:(model.checked||[]).includes(i)}))}
 out.innerHTML='<h3>'+r.errors+' erro(s) · '+(r.findings.length-r.errors)+' aviso(s)</h3>'+r.findings.map(f=>'<p>'+E(f.level+' • '+f.message)+'</p>').join('')+
 '<button onclick="inspectSite()">Corrigir página ativa</button> <button onclick="pageDesk()">Trocar página</button> <button id="receipt">Baixar laudo</button>'+
 (r.errors?'<p>Corrija os erros antes de gerar este pacote.</p>':'<p>'+((model.checked||[]).length<5?'Revisão manual pendente. Use para prévia.':'Revisão manual marcada.')+'</p><button class="primary" id="pagesZip">Baixar ZIP Pages</button>')+
 '<p>Envie somente o ZIP Pages pelo envio direto do Cloudflare Pages. Abra a URL recebida e confira o contato e uma rota inexistente.</p>'
 $('#receipt').onclick=()=>download('revisao-pages.json',JSON.stringify(report,null,2))
 if($('#pagesZip'))$('#pagesZip').onclick=()=>JSON.stringify(model)===JSON.stringify(p)&&$('#originUrl').value===(p.origin||'')?download('pages.zip',data):launchDesk()
 }catch(e){out.textContent=String(e)}
}
function addTopics(){localTopics.push(
 ['404 ou página em branco','Confira se index.html está na raiz do ZIP. Abra o HTML localmente. Se funcionar aqui, confira a pasta publicada e letras maiúsculas no caminho. Para Astro use o conteúdo de dist.'],
 ['Cloudflare Pages • envio direto','Escolha Workers & Pages, crie um projeto Pages com envio por arrastar e soltar, dê um nome e envie pages.zip. Confirme a implantação e abra o endereço pages.dev. O envio direto é manual. Para integração Git automática, escolha esse fluxo ao criar o projeto.'],
 ['DNS e domínio próprio','Cadastre o domínio no projeto Pages antes de alterar o DNS. DNS associa o nome ao destino. Confira os registros atuais, preserve e-mail e aguarde a validação de HTTPS. Só então aplique a URL final no editor e publique o novo pacote.'],
 ['WhatsApp não abre • telefone','Em Contato, informe país, DDD e número. O botão só aparece quando os campos estão válidos. A prévia do editor limita a navegação. Teste o HTML exportado e confira o destinatário.'],
 ['Descrição e título • como preencher','Título identifica o resultado da busca. Descrição resume oferta, público e região. Exemplo fictício: Projetos de interiores em Barretos para apartamentos pequenos. Peça uma visita pelo WhatsApp.'],
 ['Foto • texto alternativo','Descreva o que o visitante perderia sem a foto. Para um portfólio, prefira “Cozinha compacta com armários verdes e bancada em L” a “imagem 01”.'],
 ['Contraste e acessibilidade','Compare texto e fundo. O fiscal mede a paleta principal. Revise também botões, estados de foco e CSS próprio. Use Tab, Shift+Tab e Enter no HTML aberto e confirme onde está o foco.'],
 ['React e Next.js • JSX','JSX descreve a interface dentro do JavaScript. Site.jsx é um componente para um projeto React. page.jsx é uma página para App Router. Ambos precisam do ambiente do projeto para compilar. Para envio direto use Pages.'],
 ['API • POST e validação','Uma página envia os dados do formulário em uma requisição POST. O servidor precisa validar campos, limites e autorização antes de gravar. Confirme o sucesso somente após resposta válida. O pacote Pages deste editor não recebe dados.'],
 ['Banco SQL • tabelas e relacionamentos','Um cliente pode ter vários pedidos. Guarde o identificador do cliente em cada pedido. Uma chave estrangeira impede referências inexistentes. Defina quem pode consultar, corrigir e excluir registros antes de coletar dados.'],
 ['Login • permissões','Autenticação identifica a pessoa. Autorização define quais pedidos ela pode consultar. Um botão oculto não protege dados. Verifique a permissão no servidor em cada operação. Este editor gera páginas públicas.'],
 ['Erro 401, 403, 500','401 costuma exigir autenticação. 403 indica acesso recusado. 500 indica falha do servidor. Registre horário, rota e ação sem copiar dados pessoais. Confira a configuração e os registros do serviço responsável.'],
 ['Backup e recuperação','Em Salvar editável, guarde uma cópia JSON antes de mudar o projeto. Use Importar para conferir a cópia. O JSON inclui informações internas. Para aprovação envie apenas a prévia.'],
 ['Orçamento e escopo comercial','Registre quantidade de páginas, conteúdo fornecido, rodadas de revisão, prazo, hospedagem, domínio e manutenção. Formulários, pagamentos, loja e login exigem avaliação técnica separada.'],
 ['CSS • exemplo prático','Abra CSS do site e escreva .bv h2 { line-height: 1.2; } para aumentar o espaço entre linhas dos subtítulos. Compare em 320 px e no desktop. Desfaça pela seta se necessário.']
)

}
