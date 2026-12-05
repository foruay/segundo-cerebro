const el = id => document.getElementById(id);
const groups = [
  ['Perfil','◈',50,17,'#cae89b'], ['Decisões','◇',81,40,'#fac891'],
  ['Negociações','⇄',69,77,'#a3d5f1'], ['Diário','✎',31,77,'#f4a3b4'],
  ['Agentes','✧',19,40,'#cdb4ed']
];
let files = [], selected = '', repo, branch, local = false, version = 0;
function group(path) {
  if (path.startsWith('diario/')) return 'Diário';
  if (path.startsWith('agentes/')) return 'Agentes';
  if (path.startsWith('negociacoes/')) return 'Negociações';
  return ({'negocio.md':'Perfil','decisoes.md':'Decisões'})[path] || 'Guia';
}
function title(path) {
  if (path.startsWith('diario/')) return 'Atualização de ' + path.split('/')[1];
  return ({'README.md':'Comece aqui','AGENTS.md':'Instruções da IA','CLAUDE.md':'Instruções do Claude','negocio.md':'Perfil do negócio','decisoes.md':'Decisões do negócio','agentes/README.md':'Seus agentes','negociacoes/modelo.md':'Modelo de negociação','manual/README.md':'Passo a passo com imagens'})[path] || path.split('/').pop().replace(/\.md$/i,'').replace(/[-_]/g,' ');
}
function node(tag, text) { const n=document.createElement(tag); n.textContent=text; return n; }
function draw() {
  el('area').textContent=selected || 'Todo o acervo'; el('all').hidden=!selected;
  const query=el('search').value.toLocaleLowerCase('pt-BR');
  const matches=files.filter(p=>(!selected || group(p)===selected) && (p+' '+title(p)+' '+group(p)).toLocaleLowerCase('pt-BR').includes(query));
  el('list').replaceChildren();
  for(const p of matches) {
    const b=node('button',title(p)); b.append(node('em',p)); b.onclick=()=>openFile(p); el('list').append(b);
  }
  if (!matches.length) el('list').textContent='Nenhum arquivo encontrado.';
  Array.from(el('nodes').children).forEach((b,i)=>{b.setAttribute('aria-pressed',String(groups[i][0]===selected));const n=files.filter(p=>group(p)===groups[i][0]).length;b.querySelector('small').textContent=n+(n===1?' ficha':' fichas')});
}
function encoded(path){return path.split('/').map(encodeURIComponent).join('/')}
async function get(url,json=false){const r=await fetch(url);if(!r.ok)throw Error(String(r.status));return json?r.json():r.text()}
async function openFile(path) {
  const token=++version; const body=el('body'); body.textContent='Carregando…';
  el('edit').href='https://github.com/'+repo+'/edit/'+encoded(branch)+'/'+encoded(path);
  if(!el('reader').open)el('reader').showModal();
  try {
    const src=await get(local?'./file?path='+encodeURIComponent(path):'https://raw.githubusercontent.com/'+repo+'/'+encoded(branch)+'/'+encoded(path));
    if(token!==version)return;
    body.replaceChildren();
    for(const line of src.split(/\r?\n/)){
      if(!line.trim())continue;
      const heading=line.match(/^(#{1,6})\s+(.*)/);
      const row=node(heading?'h'+heading[1].length:'p','');
      const content=heading?heading[2]:line;
      for(const part of content.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)){
        if(part.startsWith('**')&&part.endsWith('**'))row.append(node('strong',part.slice(2,-2)));
        else {const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);if(link){
          const url=new URL(link[2],'https://github.com/'+repo+'/blob/'+encoded(branch)+'/'+encoded(path));
          if(['http:','https:'].includes(url.protocol)){const a=node('a',link[1]);a.href=url.href;a.target='_blank';a.rel='noopener';row.append(a)}else row.append(link[1]);
        }else row.append(part)}
      }body.append(row);
    }
  }catch{if(token===version)body.textContent='Não foi possível ler este arquivo. Abra-o pelo link do GitHub.'}
}
async function start(){
  try{
    let data;
    if(!location.hostname.endsWith('.github.io')){
      try{data=await get('./catalog',true)}catch{}
    }
    if(data){({repo,branch,files}=data);local=true}
    else{
      repo=location.hostname.endsWith('.github.io')?location.hostname.split('.')[0]+'/'+location.pathname.split('/')[1]:'foruay/segundo-cerebro';
      const root='https://api.github.com/repos/'+repo;
      branch=(await get(root,true)).default_branch;
      const tree=await get(root+'/git/trees/'+encodeURIComponent(branch)+'?recursive=1',true);
      if(tree.truncated)throw Error('árvore incompleta');
      files=tree.tree.filter(n=>n.type==='blob'&&/\.md$/i.test(n.path)).map(n=>n.path);
    }
    el('repo').href='https://github.com/'+repo; draw();
  }catch{el('list').textContent='Não foi possível carregar o acervo. Recarregue a página ou abra o repositório.'}
}
for(const [name,icon,x,y,color] of groups){
  const b=node('button','');b.className='node';b.style.left=x+'%';b.style.top=y+'%';b.style.setProperty('--accent',color);const glyph=node('span',icon);glyph.setAttribute('aria-hidden','true');b.append(glyph,name,node('small',''));b.onclick=()=>{selected=selected===name?'':name;draw()};el('nodes').append(b)
}
el('all').onclick=()=>{selected='';draw()};el('search').oninput=draw;el('close').onclick=()=>el('reader').close();start();