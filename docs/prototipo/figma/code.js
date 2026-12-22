// Plugin local do editor Figma. Somente nós novos, sem rede ou acesso externo.
async function montar() {
 const pg=figma.currentPage;
 const existentes=pg.children.filter(n=>/^([01][0-9]|2[0-2]) • /.test(n.name));
 if(existentes.some(n=>n.name.startsWith("01 • Entrar"))) {
   const entrada=existentes.find(n=>n.name.startsWith("01 • Entrar"));
   pg.selection=[entrada];figma.viewport.scrollAndZoomIntoView([entrada]);
   throw Error("O quadro 01 já existe. Confira as ligações na apresentação.");
 }

 const offset=pg.children.reduce((x,n)=>Math.max(x,n.x+n.width+100),0);
const styles=["Regular","Semi Bold","Bold"];
await Promise.all(styles.map(style=>figma.loadFontAsync({family:"Inter",style})));
const pal={navy:"1F3C5B",teal:"12634F",ink:"142F47",paper:"FFFFFF",mist:"F2F6F9",line:"D4E0E7",muted:"496176",border:"657B8B",green:"DDF4E9",red:"A42624",pink:"FFF1F0",gold:"854F00",sand:"FEF1DB",mint:"9DE5CC"};
const rgb=hex=>({r:parseInt(hex.slice(0,2),16)/255,g:parseInt(hex.slice(2,4),16)/255,b:parseInt(hex.slice(4),16)/255});
const C={},T={},edits=[],types={title:[32,"Bold",40],large:[23,"Bold",30],body:[16,"Regular",24],label:[16,"Semi Bold",24],small:[14,"Semi Bold",20],tag:[12,"Bold",18],stat:[40,"Bold",52]};
function fill(k){return k?[figma.variables.setBoundVariableForPaint({type:"SOLID",color:rgb(pal[k])},"color",C[k])]:[]}
function stack(p,name,axis,w,g=0,px=0,py=0,bg=null,r=0,stroke=null){
 const n=figma.createFrame();n.name=name;n.layoutMode=axis;n.primaryAxisSizingMode="AUTO";n.counterAxisSizingMode="AUTO";if(p)p.appendChild(n);
 n.fills=fill(bg);n.itemSpacing=g;n.paddingLeft=n.paddingRight=px;n.paddingTop=n.paddingBottom=py;n.cornerRadius=r;n.clipsContent=false;
 if(stroke){n.strokes=fill(stroke);n.strokeAlign="INSIDE";}
 if(w){n.resize(w,1);n.layoutSizingHorizontal="FIXED";n.layoutSizingVertical="HUG"}
 if(axis==="HORIZONTAL")n.counterAxisAlignItems="CENTER";
 return n
}
const row=(p,n,...a)=>stack(p,n,"HORIZONTAL",...a),col=(p,n,...a)=>stack(p,n,"VERTICAL",...a);
function tx(p,s,ty="body",color="ink",w=0){
 const t=figma.createText();p.appendChild(t);t.fontName={family:"Inter",style:types[ty][1]};t.fontSize=types[ty][0];t.lineHeight={unit:"PIXELS",value:types[ty][2]};t.characters=s;t.name=s.slice(0,54);t.fills=fill(color);
 if(w){t.resize(w,24);t.textAutoResize="HEIGHT"}else t.textAutoResize="WIDTH_AND_HEIGHT";
 edits.push(t.setTextStyleIdAsync(T[ty].id));return t
}
function block(p,name,w,h,bg,rad=0){let n=figma.createRectangle();p.appendChild(n);n.name=name;n.resize(w,h);n.fills=fill(bg);n.cornerRadius=rad;return n}
const space=n=>{n.primaryAxisAlignItems="SPACE_BETWEEN";return n};
const place=(n,x,y)=>{n.x=x+offset;n.y=y;return n};

const coll=figma.variables.createVariableCollection('MentoriaGestor');
for(const [k,hex] of Object.entries(pal)){
 let v=figma.variables.createVariable("Cor/"+k,coll,"COLOR");v.scopes=["FRAME_FILL","SHAPE_FILL","TEXT_FILL","STROKE_COLOR"];v.setValueForMode(coll.defaultModeId,rgb(hex));v.setVariableCodeSyntax("WEB","var(--"+k+")");C[k]=v
}
for(const [key,[size,style,lh]] of Object.entries(types)){let st=figma.createTextStyle();st.name="MentoriaGestor/"+key;st.fontName={family:"Inter",style};st.fontSize=size;st.lineHeight={unit:"PIXELS",value:lh};T[key]=st}
let lib=place(col(pg,'00 • Componentes e estilos',430,22,32,32,'paper',16,'line'),120,120);
tx(lib,"MentoriaGestor","title","navy");tx(lib,"COMPONENTES  /  WEB III","tag","teal");
const comp={};
function atom(key,name,label,ty,fg,bg,border,px=16,py=11,w=0){
 const n=figma.createComponent();lib.appendChild(n);n.name=name;n.layoutMode='HORIZONTAL';n.primaryAxisAlignItems='CENTER';n.counterAxisAlignItems='CENTER';n.primaryAxisSizingMode="AUTO";n.counterAxisSizingMode="AUTO";n.paddingLeft=n.paddingRight=px;n.paddingTop=n.paddingBottom=py;n.cornerRadius=10;n.fills=fill(bg);
 if(border){n.strokes=fill(border);n.strokeWeight=1;n.strokeAlign='INSIDE'}
 const t=tx(n,label,ty,fg);const prop=n.addComponentProperty("Texto","TEXT",label);t.componentPropertyReferences={characters:prop};
 if(w){n.resize(w,types[ty][2]+2*py);n.primaryAxisAlignItems="MIN"}
 comp[key]={id:n.id,prop};return n
}
atom("primary","Botão / Principal","Salvar alterações","label","paper","navy");
atom("secondary","Botão / Secundário","Cancelar","label","navy","paper","border");
atom("edit","Botão / Editar","Editar","label","paper","gold");
atom("link","Botão / Destrutivo","Excluir","label","red","paper","line");
atom("input","Campo / Preenchido","Ana Lima","body","ink","paper","border",14,11,318);
atom("focus","Campo / Foco","15","body","ink","paper","teal",14,11,318).strokeWeight=3;
atom("invalid","Campo / Erro","0","body","red","pink","red",14,11,318).strokeWeight=2;
atom("alert","Alerta / Sucesso","Plano registrado.","label","teal","green",null,14,12,318);
atom("error","Alerta / Erro","Confira os dados.","label","red","pink",null,14,12,318);
atom("chip","Estado / Ativo","Ativo","small","teal","green",null,12,5);
atom("pending","Estado / Pendente","Pendente","small","gold","sand",null,12,5);
atom("card","Cartão / Atalho","Planos de ação","label","navy","mist","line",20,24,318);
tx(lib,"CORES E CONTRASTE  /  TEXTO BRANCO","tag","muted");
for(const [k,txt] of [["navy","Principal   •   11,32 para 1"],["gold","Editar   •   6,74 para 1"],["red","Erro   •   7,29 para 1"]]){let z=row(lib,"Contraste",318,8,16,9,k,8);tx(z,txt,"label","paper")}
await Promise.all(edits);
const wire=[];
for(let i=0;i<4;i++){
 const w=place(col(pg,"Wireframe / "+(i+1),340,18,20,22,"paper",12,"line"),670+i*400,120);
 tx(w,["1   Acessar a conta","2   Encontrar o aluno","3   Corrigir a meta","4   Conferir o resultado"][i],"label");
 block(w,"Navegação",300,30,"line",4);block(w,"Título",155,17,"border",3);
 for(let j=0;j<(i===2?4:3);j++){if(!i||i===2)block(w,"Rótulo",98,8,"line",2);block(w,"Conteúdo",300,39,"mist",4)}
 const go=row(w,"Ação",null,5,16,9,"muted",6);tx(go,["Entrar","Editar","Salvar alterações","Ver planos"][i],"small","paper");wire.push(w)
}
await Promise.all(edits);

 const A={}; for(const k of Object.keys(comp)) A[k]=await figma.getNodeByIdAsync(comp[k].id);
const screens={},links=[];
function goto(n,key){if(key)links.push([n,key]);return n}
function ins(p,k,label,to="",width=0){
 const n=A[k].createInstance();p.appendChild(n);n.name=label;n.setProperties({[comp[k].prop]:label});

 if(width){n.resize(width,n.height);n.layoutSizingHorizontal="FIXED"}
 return goto(n,to)
}
function screen(key,name,x,y,w=1280){
 let n=place(col(pg,name,w,0,0,0,"mist"),x,y);screens[key]=n;return n
}
function top(n,m=false,student=false){
 const nav=space(row(n,"Navegação",n.width,20,m?20:88,18,"navy"));
 const word=row(nav,"MentoriaGestor",0,0);tx(word,"Mentoria",m?"label":"large","paper");tx(word,"Gestor",m?"label":"large","mint");goto(word,m?(student?"tasks":"mlist"):"home");
 if(!m){let menus=row(nav,"Seções",0,32);for(let [s,d] of [["Início","home"],["Alunos","list"],["Planos de ação","history"]]){const a=row(menus,s,0,0,4,8);tx(a,s,"label","paper");goto(a,d)}}
 let end=row(nav,"Sessão",0,14);if(!m)tx(end,student?"Ana Lima":"Lia Rocha","body","paper");let mark=row(end,"Perfil",0,0,12,10,"mint",30);tx(mark,student?"AL":"LR","small","navy");if(!m)goto(tx(end,"Sair","small","paper"),"login")
}
function wrap(n,m=false){let box=col(n,'Conteúdo',n.width,m?18:24,m?20:88,m?24:38);return box}
function title(p,s,a,desc,m=false){const z=col(p,"Título",m?350:750,6);tx(z,a,"tag","teal");tx(z,s,m?"large":"title","ink",m?350:740);if(desc)tx(z,desc,"body","muted",m?350:740);return z}
function field(p,k,v,w=451,state='input',dest=''){let z=col(p,k,w,6);tx(z,k,"label");ins(z,state,v,dest,w);return z}
function bottom(n,min){const h=Math.max(min,n.height+22);n.resize(n.width,h);n.layoutSizingVertical="FIXED"}
function card(p,w,t,a,s,d){const z=col(p,t,w,9,24,22,"paper",14,"line");tx(z,t,"small","muted");tx(z,a,"title","navy");tx(z,s,"body","teal",w-48);goto(z,d)}
function progress(p,w,count=2){let r=row(p,"Progresso",w,6);for(let i=0;i<3;i++)block(r,"Ação "+(i+1),(w-12)/3,8,i<count?"teal":"line",4)}
function cover(p,s){return col(p,s,1104,22,36,32,"paper",16,"line")}
function studentRow(p,who,topic,count,plan="Semestral",ok=true){
 const z=space(row(p,who,1056,12,0,14));const av=row(z,"Aluno",238,12);let mk=row(av,"Iniciais",0,0,12,10,"mist",30);tx(mk,who.split(" ").map(t=>t[0]).join(""),"small","navy");tx(av,who,"label");tx(z,topic,"body","ink",164);tx(z,plan,"body","muted",114);tx(z,count+" sessões","body","ink",105);ins(z,ok?"chip":"pending",ok?"Ativo":"Inativo");const act=row(z,'Ações',0,8);if(who==="Ana Lima"){ins(act,"edit","Editar","edit");ins(act,"secondary","Planos","history");ins(act,"link","Excluir","delete")}else tx(act,"Sem atividade recente","small","muted",260);
}
function drawList(k,nm,x,y,mode=""){
 const n=screen(k,nm,x,y);top(n);const p=wrap(n);
 const r=space(row(p,"Ações",1104,12));title(r,"Alunos","MENTORIA","Consulte as metas e os planos de cada aluno.");ins(r,"primary","Cadastrar aluno","new");
 if(mode)ins(p,"alert",mode,"",1104);
 const z=col(p,"Lista de alunos",1104,12,24,24,"paper",16,"line");
 let bar=space(row(z,"Pesquisar",1056,16));field(bar,"Buscar por nome","Digite o nome do aluno",458,"input","search");tx(bar,k==="added"?"4 alunos":"3 alunos","small","muted");
 let h=row(z,'Colunas',1056,0,0,10);for(let [t,w] of [["ALUNO",242],["CONCURSO",167],["PLANO",125],["META SEMANAL",123],["SITUAÇÃO",117],["AÇÕES",205]])tx(h,t,"tag","muted",w);
 block(z,"Divisor",1056,1,"line");
 const names=[["Ana Lima","Bombeiro PE",k==="updated"?15:12],["Bruno Reis","PC BA",18,"Anual"],["Carla Luz","Perícia AL",15,"Trimestral",false]];
 if(k==="added")names.push(["Diego Paz","PM PE",10,"Semestral"]);for(let arr of names){studentRow(z,...arr);block(z,"Divisor",1056,1,"line")}bottom(n,844)
}
function editForm(k,name,x,y,mode){
 let n=screen(k,name,x,y);top(n);let p=wrap(n);let novo=mode==="new",err=mode==="error";title(p,novo?"Cadastrar aluno":"Editar aluno","ALUNOS",novo?"Dados da nova matrícula.":"Ana Lima   /   Bombeiro PE");
 const z=cover(p,"Cadastro");if(err)ins(z,"error","Corrija a meta semanal para continuar.","",1032);
 let fields=[["Nome",novo?"Diego Paz":"Ana Lima"],["E-mail",novo?"diego@example.org":"ana@example.org"],["Telefone (opcional)",""],["Concurso-alvo",novo?"PM PE":"Bombeiro PE"],["Meta semanal de sessões",novo?"10":err?"0":mode==="fix"?"15":"0"],["Início da mentoria","01/12/2026"],["Plano","Semestral"],["Situação","Ativo"]];
 for(let i=0;i<fields.length;i+=2){let r=row(z,"Linha de campos",1032,24);r.counterAxisAlignItems="MIN";for(let j=i;j<i+2;j++){if(novo&&j===7)continue;const f=field(r,fields[j][0],fields[j][1]||"Opcional",504,j===4?(err?"invalid":"focus"):"input",j===4&&!novo?(err?"fix":"error"):"");if(err&&j===4)tx(f,"Informe pelo menos 1 sessão.","small","red")}}
 if(!novo){let r=row(z,"Documentos",1032,24);field(r,"Edital · PDF de até 5 MB","Escolher arquivo",504);field(r,"Plano de ação · PDF de até 5 MB","Escolher arquivo",504)}
 const a=row(z,"Ações",0,12);ins(a,"primary",novo?"Cadastrar aluno":err?"Corrigir meta":"Salvar alterações",novo?"added":mode==="fix"?"saving":err?"fix":"error");ins(a,"secondary","Cancelar","list");bottom(n,892)
}
function locator(k,name,x,y,t,s,but,to){let n=screen(k,name,x,y);top(n);let p=wrap(n);let z=cover(p,"Resultado");tx(z,t,"title");tx(z,s,"body","muted",1000);const r=row(z,"Ações",0,14);ins(r,"primary",but,to);ins(r,"secondary","Voltar aos alunos","list");bottom(n,780)}


let log=screen("login","01 • Entrar",120,1600);
let duo=row(log,"Acesso",1280,0);const brand=col(duo,"MentoriaGestor",612,34,74,94,"navy");brand.resize(612,826);brand.primaryAxisAlignItems="CENTER";
const word=row(brand,"Marca",0,0);tx(word,"Mentoria","large","paper");tx(word,"Gestor","large","mint");
tx(brand,"Acompanhe cada quinzena de estudos.","stat","paper",455);
tx(brand,"Organize as metas dos alunos e acompanhe as ações de cada plano.","body","paper",439);
const sample=col(brand,"Quinzena",426,14,24,22,"paper",16);tx(sample,"PLANO QUINZENAL","tag","teal");tx(sample,"2 de 3 ações concluídas","large");progress(sample,378);
const login=col(duo,"Login",668,24,100,40,"mist");tx(login,"Acesse sua conta","title");field(login,"E-mail","lia@example.org",468,"focus");field(login,"Senha","••••••••••••",468);ins(login,"primary","Entrar","home",468);
let home=screen("home","02 • Painel",1540,1600);top(home);let a=wrap(home);
title(a,"Olá, Lia","VISÃO GERAL","Acompanhe as metas e as ações da sua mentoria.");
const stats=row(a,"Resumo",1104,18);card(stats,356,"Alunos ativos","2","Ver todos os alunos","list");card(stats,356,"Metas dos alunos ativos","30 sessões","Total por semana","list");card(stats,356,"Planos registrados","2","Consultar histórico","history");
let hero=cover(a,"Acompanhamento");tx(hero,"Acesso rápido","large");const linksRow=row(hero,"Atalhos",1032,18);ins(linksRow,"card","Gerenciar alunos","list",332);ins(linksRow,"card","Cadastrar aluno","new",332);ins(linksRow,"card","Planos de ação","history",332);
bottom(home,826);
drawList("list","03 • Alunos",2960,1600);
editForm("edit","04 • Editar aluno",4380,1600,"edit");
editForm("error","05 • Meta inválida",120,2900,"error");
editForm("fix","06 • Corrigir para 15 sessões",1540,2900,"fix");
let wait=screen("saving","07 • Envio em andamento",2960,2900);let wp=wrap(wait);let wc=cover(wp,"Aguarde");tx(wc,"Salvando alterações…","large");tx(wc,"Aguarde a confirmação para continuar.","body","muted");bottom(wait,826);
drawList("updated","08 • Alteração salva",4380,2900,"Dados de Ana Lima atualizados. Meta semanal de 15 sessões.");
editForm("new","09 • Cadastro",120,4200,"new");drawList("added","10 • Aluno cadastrado",1540,4200,"Diego Paz cadastrado com sucesso.");
locator("delete","11 • Confirmação da exclusão",2960,4200,"Excluir Ana Lima?","Esta ação remove o cadastro e os planos vinculados.","Cancelar","list");
ins(screens.delete.findOne(v=>v.name==="Ações"&&v.type==="FRAME"),"link","Confirmar exclusão","removed");
locator("removed","12 • Exclusão concluída",4380,4200,"Cadastro excluído","Ana Lima foi removida da lista.","Ir ao painel","home");
let resultSearch=screen("search","13 • Filtrar alunos",120,5400);top(resultSearch);let holder=wrap(resultSearch);title(holder,"Alunos","BUSCA","1 resultado para Ana");let only=col(holder,"Resultado",1104,16,24,24,"paper",16);field(only,"Buscar por nome","Ana",470,"focus");studentRow(only,"Ana Lima","Bombeiro PE",12);ins(only,"secondary","Limpar busca","list");bottom(resultSearch,820);
let hist=screen("history","14 • Histórico quinzenal",1540,5400);top(hist);
let h=wrap(hist);let bar=space(row(h,"Aluno",1104,12));title(bar,"Planos de ação","ANA LIMA","Bombeiro PE   /   Histórico por relatório");ins(bar,"primary","Criar plano de ação","plan");
const q=cover(h,"16 a 30 de dezembro");let qr=space(row(q,"Período atual",1032));tx(qr,"16 a 30 de dezembro de 2026","large");ins(qr,"chip","2 de 3 concluídas");tx(q,"Relatório de 15/12/2026","body","muted");progress(q,1032);
for(let [t,b] of [["Direito Penal  ·  Refazer 10 questões do caderno de erros",1],["Português  ·  Revisar concordância verbal",1],["Direito Constitucional  ·  Revisar direitos fundamentais",0]]){let r=space(row(q,"Tarefa",1032));tx(r,t,"body");ins(r,b?"chip":"pending",b?"Concluída":"Pendente")}
let actions=row(q,"Ações",0,12);ins(actions,"primary","Reaproveitar pendência","plan");ins(actions,"secondary","Visão da aluna","tasks");
let old=space(row(h,"Plano anterior",1104,16,28,28,"paper",16,"line"));tx(old,"1 a 15 de dezembro de 2026","large");ins(old,"chip","3 de 3 concluídas");bottom(hist,876);
let plan=screen("plan","15 • Novo plano",2960,5400);top(plan);let pb=wrap(plan);title(pb,"Criar plano de ação","ANA LIMA","Bombeiro PE   /   Próxima quinzena");let pf=cover(pb,"Plano da quinzena");let dr=row(pf,"Datas",0,18);for(let [l,v] of [["Relatório de origem","30/12/2026"],["Início","31/12/2026"],["Fim","14/01/2027"]])field(dr,l,v,332);field(pf,"Ação 1","Revisar direitos fundamentais e listar as dúvidas.",1032);field(pf,"Prazo da ação","10/01/2027",332,"focus");let btn=row(pf,"Ações",0,12);ins(btn,"primary","Salvar plano","created");ins(btn,"secondary","Cancelar","history");bottom(plan,820);
locator("created","16 • Plano salvo",4380,5400,"Plano de Ana Lima registrado","31/12/2026 a 14/01/2027  ·  1 ação pendente. O plano anterior continua no histórico.","Ver histórico","after");
let next=screen("after","17 • Histórico atualizado",120,6700);top(next);let np=wrap(next);title(np,"Planos de ação","ANA LIMA","3 planos registrados");for(let [date,val] of [["31/12/2026 a 14/01/2027","0 de 1 concluída"],["16/12/2026 a 30/12/2026","2 de 3 concluídas"],["01/12/2026 a 15/12/2026","3 de 3 concluídas"]]){let z=space(row(np,"Plano",1104,10,24,24,"paper",12,"line"));tx(z,date,"large");ins(z,"chip",val)}bottom(next,820);
for(let i=0;i<2;i++){
 let n=screen(i?"done":"tasks",i?"22 • Ação concluída":"21 • Minhas ações",1600+i*490,6700,390);top(n,true,true);let p=wrap(n,true);title(p,"Meu plano de ação","ANA LIMA","16 a 30 de dezembro de 2026",true);
 let z=col(p,"Progresso",350,10,18,18,"paper",14,"line");tx(z,(i?3:2)+" de 3 ações concluídas","label","teal");progress(z,314,i?3:2);
 for(let [j,t,d] of [[0,"Direito Penal","Refazer 10 questões do caderno de erros."],[1,"Português","Revisar concordância verbal."],[2,"Direito Constitucional","Revisar direitos fundamentais e listar as dúvidas."]]){
 let c=col(p,t,350,8,18,16,"paper",14,"line");tx(c,t,"label");tx(c,d,"body","muted",314);
 if(j===2){tx(c,"Prazo de 30/12","small","gold");ins(c,i?"secondary":"primary",i?"Desfazer conclusão":"Marcar como concluída",i?"tasks":"done",314)}else ins(c,"chip",j?"Concluída em 21/12":"Concluída em 18/12")}
 ins(p,"secondary","Voltar ao histórico","history",350);bottom(n,850)
}
for(let i=0;i<3;i++){
 let n=screen(["mlist","medit","msaved"][i],["18 • Alunos no celular","19 • Edição no celular","20 • Meta salva no celular"][i],2650+i*470,6700,390);top(n,true);let p=wrap(n,true);title(p,i===1?"Editar aluno":"Alunos","MENTORIA",i===1?"Ana Lima":"Gerencie as metas de estudo.",true);
 if(i===1){let z=col(p,"Dados",350,16,16,18,"paper",14);for(let [l,v] of [["Nome","Ana Lima"],["E-mail","ana@example.org"],["Concurso-alvo","Bombeiro PE"],["Meta semanal de sessões","15"],["Início da mentoria","01/12/2026"],["Plano","Semestral"]])field(z,l,v,318,l.startsWith("Meta")?"focus":"input");ins(z,"primary","Salvar alterações","msaved",318);ins(z,"secondary","Cancelar","mlist",318)}
 else {if(i===2)ins(p,"alert","Meta de Ana Lima atualizada.","",350);field(p,"Buscar por nome","Ana",350);let z=col(p,"Ana Lima",350,12,16,18,"paper",14,"line");let r=space(row(z,"Nome",318));tx(r,"Ana Lima","large");ins(r,"chip","Ativo");tx(z,"Bombeiro PE  ·  Semestral","body","muted");tx(z,(i===2?"15":"12")+" sessões por semana","label");let a=row(z,"Controles",318,8);ins(a,"edit","Editar","medit");ins(a,"secondary","Planos","tasks");ins(a,"link","Excluir","delete")}
 bottom(n,844)
}
await Promise.all(edits);

 const falhas=[];
 const navegacao=[...links,[wait,"updated",true]];
 for (const [from,to,auto] of navegacao) {
   const destino=screens[to];
   let pai=from;
   while(pai.parent&&pai.parent!==pg)pai=pai.parent;
   if(pai===destino)continue;
   const trigger=auto?{type:"AFTER_TIMEOUT",timeout:0.55}:{type:"ON_CLICK"};
   const salto={type:"NODE",destinationId:destino.id,navigation:"NAVIGATE",preserveScrollPosition:false};
   try {
     await from.setReactionsAsync([{trigger,actions:[Object.assign({},salto,{transition:{type:"DISSOLVE",duration:0.16,easing:{type:"EASE_OUT"}}})]}]);
   } catch (e) {
     try{
       await from.setReactionsAsync([{trigger,actions:[Object.assign({},salto,{transition:null})]}]);
     } catch (finalError) {
       falhas.push(pai.name+" / "+from.name+" → "+destino.name);
     }
   }
 }
 if(falhas.length){
   const avisos=place(col(pg,"Revisar ligações",940,12,20,20,"pink",10),2350,120);
   tx(avisos,"Conferir estas ligações na aba Protótipo","large","red");
   for(const linha of falhas)tx(avisos,linha,"body","ink",900);
   await Promise.all(edits);
   pg.selection=[avisos];figma.viewport.scrollAndZoomIntoView([avisos]);
   return "Telas criadas. Veja as ligações indicadas no quadro de revisão.";
 }
 pg.selection=[log];figma.viewport.scrollAndZoomIntoView([log]);
 return "Protótipo pronto. Apresente o quadro 01 • Entrar.";
}
montar().then(msg=>figma.closePlugin(msg)).catch(e=>figma.closePlugin("Confira o arquivo. "+e.message));
