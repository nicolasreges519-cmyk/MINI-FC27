/* MINI FC27 — fundação jogável da Carreira de Jogador.
   Progresso local no dispositivo; partidas simuladas nesta primeira etapa. */
(()=>{'use strict';
const KEY='mini-fc27-player-career-v1';
const $=(tag,attrs={},html='')=>{const e=document.createElement(tag);Object.assign(e,attrs);if(html)e.innerHTML=html;return e};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const safe=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state=null;
const root=$('section',{id:'miniPlayerCareer',hidden:true});
root.style.cssText='position:fixed;inset:0;z-index:12000;background:radial-gradient(ellipse at 70% 10%,#203b50,#08111e 65%);color:#f5f7fb;font:14px Arial,sans-serif;overflow:auto;padding:clamp(12px,3vw,30px);box-sizing:border-box';
document.body.append(root);
const style=$('style');style.textContent=`
#miniPlayerCareer *{box-sizing:border-box}#miniPlayerCareer .pc-wrap{max-width:1100px;margin:auto}
#miniPlayerCareer .pc-head{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #ffffff25;padding-bottom:12px}
#miniPlayerCareer h1{font-size:clamp(22px,4vw,36px);margin:0}#miniPlayerCareer h2{font-size:18px;margin:0 0 10px}
#miniPlayerCareer .pc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:14px 0}
#miniPlayerCareer .pc-card{background:#ffffff0d;border:1px solid #ffffff22;border-radius:12px;padding:14px;min-width:0}
#miniPlayerCareer .pc-muted{color:#b6c5d7}#miniPlayerCareer .pc-stat{font-size:26px;font-weight:900;color:#c5ff73}
#miniPlayerCareer button,#miniPlayerCareer input,#miniPlayerCareer select{font:inherit}
#miniPlayerCareer button{border:1px solid #ffffff35;border-radius:8px;padding:10px 14px;background:#263b55;color:white;cursor:pointer}
#miniPlayerCareer button.primary{background:#c5ff73;color:#14200e;border:0;font-weight:900}
#miniPlayerCareer button:disabled{opacity:.4;cursor:not-allowed}
#miniPlayerCareer input,#miniPlayerCareer select{width:100%;padding:11px;border-radius:8px;border:1px solid #ffffff38;background:#101e30;color:white;margin:5px 0 12px}
#miniPlayerCareer .pc-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
#miniPlayerCareer .pc-feed{display:grid;gap:8px}#miniPlayerCareer .pc-item{padding:10px;border-left:3px solid #c5ff73;background:#ffffff0a;border-radius:5px}
#miniPlayerCareer .pc-bar{height:9px;background:#ffffff20;border-radius:9px;overflow:hidden;margin:6px 0 12px}#miniPlayerCareer .pc-bar i{display:block;height:100%;background:#c5ff73}
#miniPlayerCareer .pc-modal{max-width:560px;margin:5vh auto;background:#101e30;border:1px solid #ffffff30;border-radius:14px;padding:20px}
@media(max-width:600px){#miniPlayerCareer .pc-head{align-items:flex-start}#miniPlayerCareer .pc-grid{grid-template-columns:1fr 1fr}#miniPlayerCareer .pc-card{padding:11px}}
`;document.head.append(style);
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){alert('Não foi possível salvar a carreira neste navegador.')}}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function clubNames(){return (window.miniAvailableClubs?.()||[]).map(c=>c.name).filter(Boolean)}
function modal(title,body,actions){const shade=$('div',{className:'pc-modal-shade'});shade.style.cssText='position:fixed;inset:0;background:#000b;z-index:2;display:grid;place-items:center;padding:12px';const box=$('div',{className:'pc-modal'});box.innerHTML='<h2>'+safe(title)+'</h2>'+body;const row=$('div',{className:'pc-actions'});actions.forEach(a=>{const b=$('button',{className:a.primary?'primary':''},safe(a.label));b.onclick=()=>{shade.remove();a.run()};row.append(b)});box.append(row);shade.append(box);root.append(shade)}
function startScreen(){root.innerHTML='<div class="pc-wrap"><header class="pc-head"><div><div class="pc-muted">MINI FC27 · MODO CARREIRA</div><h1>CARREIRA DE JOGADOR</h1></div><button id="pcBack">VOLTAR AO MENU</button></header><div class="pc-card" style="max-width:620px;margin:24px auto"><h2>Crie sua trajetória</h2><label>Nome do jogador<input id="pcName" maxlength="28" value="Niccolas"></label><label>Clube inicial<select id="pcClub"></select></label><label>Posição<select id="pcPosition"><option>Atacante</option><option>Ponta-direita</option><option>Ponta-esquerda</option><option>Meia-atacante</option><option>Meio-campista</option><option>Volante</option><option>Zagueiro</option><option>Lateral-direito</option><option>Lateral-esquerdo</option><option>Goleiro</option></select></label><p class="pc-muted">Sua carreira terá evolução, treinos, partidas, entrevistas e notícias que reagem ao seu desempenho. O progresso fica salvo neste navegador.</p><button class="primary" id="pcCreate">COMEÇAR CARREIRA</button></div></div>';
const select=root.querySelector('#pcClub');clubNames().forEach((n,i)=>{const o=$('option',{value:n},safe(n));if(i===0)o.selected=true;select.append(o)});
root.querySelector('#pcBack').onclick=close;
root.querySelector('#pcCreate').onclick=()=>{const name=root.querySelector('#pcName').value.trim()||'Niccolas',club=select.value||'Clube inicial';state={name,club,position:root.querySelector('#pcPosition').value,age:17,season:2027,week:1,overall:62,potential:88,fitness:92,morale:70,form:0,goals:0,assists:0,appearances:0,training:0,coins:25000,history:['Você assinou seu primeiro contrato com '+club+'.'],lastEvent:'Novo começo',created:Date.now()};save();render()};
}
function dialogue(){const s=state;const lines=[];if(s.form>=3)lines.push('A imprensa está falando muito bem de '+s.name+'. O que mudou nesta fase?');if(s.form<=-2)lines.push('A sequência recente preocupa. Como pretende recuperar sua confiança?');if(s.goals>=5)lines.push('Você já marcou '+s.goals+' gols na temporada. A artilharia virou objetivo?');if(s.overall>=75)lines.push('Sua evolução chamou atenção. Está pronto para assumir mais responsabilidade?');if(s.morale<45)lines.push('Como está o ambiente depois de algumas semanas difíceis?');if(!lines.length)lines.push('Como está sendo sua adaptação ao '+s.club+'?','Qual é sua maior meta para esta temporada?','O que você está aprendendo nos treinamentos?');return lines[Math.floor(Math.random()*lines.length)]}
function feedItem(text){state.history.unshift(text);state.history=state.history.slice(0,18)}
function render(){if(!state){startScreen();return}root.innerHTML='<div class="pc-wrap"><header class="pc-head"><div><div class="pc-muted">MINI FC27 · TEMPORADA '+state.season+'</div><h1>'+safe(state.name)+'</h1><div class="pc-muted">'+safe(state.club)+' · '+safe(state.position)+' · '+state.age+' anos</div></div><button id="pcExit">MENU</button></header><div class="pc-grid"><section class="pc-card"><div class="pc-muted">GERAL</div><div class="pc-stat">'+state.overall+'</div><div class="pc-muted">Potencial '+state.potential+'</div></section><section class="pc-card"><div class="pc-muted">FORMA</div><div class="pc-stat">'+(state.form>0?'+':'')+state.form+'</div><div class="pc-muted">Moral '+state.morale+'/100</div></section><section class="pc-card"><div class="pc-muted">TEMPORADA</div><div class="pc-stat">'+state.appearances+'</div><div class="pc-muted">Jogos · '+state.goals+' gols · '+state.assists+' assistências</div></section><section class="pc-card"><div class="pc-muted">CONDICIONAMENTO</div><div class="pc-stat">'+state.fitness+'%</div><div class="pc-bar"><i style="width:'+state.fitness+'%"></i></div><div class="pc-muted">Semana '+state.week+' · moedas € '+state.coins.toLocaleString('pt-BR')+'</div></section></div><div class="pc-grid"><section class="pc-card"><h2>Centro de treinamento</h2><p class="pc-muted">Treine para evoluir atributos. Treinos intensos consomem condicionamento.</p><div class="pc-actions"><button class="primary" id="pcTrain">TREINO TÉCNICO</button><button id="pcRest">RECUPERAR</button></div></section><section class="pc-card"><h2>Próximo desafio</h2><p>Semana '+state.week+' da temporada. Prepare-se para buscar espaço na equipe.</p><div class="pc-actions"><button class="primary" id="pcMatch">SIMULAR PARTIDA</button><button id="pcInterview">ENTREVISTA</button></div></section></div><div class="pc-grid"><section class="pc-card"><h2>Noticiário e bastidores</h2><div class="pc-feed" id="pcFeed"></div></section><section class="pc-card"><h2>Metas pessoais</h2><p>Participações: '+state.appearances+'/10</p><p>Gols: '+state.goals+'/5</p><p>Evolução geral: '+state.overall+'/90</p><p class="pc-muted">As conversas, notícias e objetivos mudam com o que acontece na sua carreira.</p></section></div></div>';
root.querySelector('#pcExit').onclick=close;const feed=root.querySelector('#pcFeed');state.history.slice(0,8).forEach(item=>feed.append($('div',{className:'pc-item'},safe(item))));
root.querySelector('#pcTrain').onclick=()=>{if(state.fitness<18)return alert('Você precisa descansar antes de treinar novamente.');state.fitness-=18;state.training++;state.overall=clamp(state.overall+(Math.random()<.72?1:0),40,state.potential);state.morale=clamp(state.morale+2,0,100);feedItem('Treino concluído: '+state.name+' trabalhou fundamentos e evolução técnica. Geral: '+state.overall+'.');save();render()};
root.querySelector('#pcRest').onclick=()=>{state.fitness=clamp(state.fitness+28,0,100);state.morale=clamp(state.morale+3,0,100);feedItem('Dia de recuperação: condicionamento e moral melhoraram.');save();render()};
root.querySelector('#pcMatch').onclick=()=>{const rating=clamp((state.overall-60)/15+(state.fitness-65)/45+(Math.random()-.35)*2,-2,3);const played=rating>-.9;state.week++;state.fitness=clamp(state.fitness-15,20,100);if(played){state.appearances++;state.form=clamp(state.form+(rating>1?1:rating<-.4?-1:0),-5,5);if(Math.random()<clamp(.12+rating*.1,0,.65)){state.goals++;feedItem('NOTÍCIA: '+state.name+' marcou e ganhou destaque entre os torcedores.')}else if(Math.random()<.18){state.assists++;feedItem('NOTÍCIA: '+state.name+' deu uma assistência importante.')}else feedItem('Pós-jogo: '+state.name+' participou da partida. Avaliação interna: '+(rating>1?'boa':rating<-.4?'abaixo do esperado':'regular')+'.')}else{state.morale=clamp(state.morale-2,0,100);feedItem('NOTÍCIA: '+state.name+' ficou no banco e terá de buscar espaço nos próximos treinos.')}state.morale=clamp(state.morale+(rating>1?3:-1),0,100);save();modal('Resumo da partida','<p>'+safe(state.name)+(played?' entrou em campo.':' não foi utilizado.')+'</p><p>Desempenho: '+(rating>1?'muito bom':rating>0?'regular':'precisa melhorar')+'.</p><p class="pc-muted">Esta é uma simulação textual de carreira; a partida 3D ainda não está ligada a este resultado.</p>',[{label:'CONTINUAR',primary:true,run:render}])};
root.querySelector('#pcInterview').onclick=()=>{
 const q=dialogue();
 const actions=[
  {label:'AGRADECER AO TIME',primary:true,run:()=>{
   state.morale=clamp(state.morale+4,0,100);
   feedItem('Entrevista: '+state.name+' destacou o trabalho coletivo.');
   save();render();
  }},
  {label:'FALAR SOBRE METAS',run:()=>{
   state.morale=clamp(state.morale+2,0,100);
   feedItem('Entrevista: '+state.name+' falou sobre seus objetivos para a temporada.');
   save();render();
  }},
  {label:'SAIR',run:render}
 ];
 modal('ENTREVISTA COM A IMPRENSA','<p>'+safe(q)+'</p><div id="pcAnswers"></div>',actions);
};
}
function open(){root.hidden=false;state=load();if(state)render();else startScreen()}
function close(){root.hidden=true;const menu=document.getElementById('fcMenu');if(menu){menu.hidden=false;document.body.classList.add('fc-menu-open')}}
window.miniPlayerCareerOpen=open;
window.miniPlayerCareerReset=()=>{if(confirm('Apagar a carreira salva neste aparelho?')){localStorage.removeItem(KEY);state=null;render()}};
document.addEventListener('click',e=>{const b=e.target.closest('#fcMenu .fcOption[data-mode="player"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();document.querySelectorAll('#fcMenu .fcOption').forEach(x=>x.classList.toggle('fcSelected',x===b));document.getElementById('fcMenu').hidden=true;document.body.classList.remove('fc-menu-open');open()},true);
})();