// Os testes alteram os dados. Só executá-los em uma cópia local descartável da demonstração.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const base = 'http://127.0.0.1:8091';
const senha = process.env.DEMO_PASSWORD;
if (!senha) throw new Error('Defina DEMO_PASSWORD para a base de teste.');
const pasta = 'evidencias';
fs.mkdirSync(pasta,{recursive:true});
const checks = [];
function ok(msg){console.log('PASS',msg); checks.push(msg);}
(async()=>{
  const browser = await chromium.launch({headless:true});
  const p = await browser.newPage({locale:'pt-BR'});
  p.setDefaultTimeout(7000);
  const erros = [];
  p.on('pageerror', e=>erros.push(e.message));
  p.on('response', r=>{ if(r.status()>=500) erros.push(r.url()); });
  const btn = (name)=>p.getByRole('button',{name,exact:true});
  const link = (name)=>p.getByRole('link',{name,exact:true}).first();
  async function clicar(loc){
    await Promise.all([p.waitForEvent('domcontentloaded'),loc.click()]);
  }
  async function nome(texto){
    await p.getByText(texto,{exact:false}).first().waitFor({state:'visible'});
  }
  async function entrar(email){
    await p.goto(base+'/login');
    await p.fill('#email',email);
    await p.fill('#senha',senha);
    await clicar(btn('Entrar'));
    await nome('Acesso realizado com sucesso.');
  }
  async function salvarTela(nome,w) {
    await p.setViewportSize({width:w,height:900});
    await p.evaluate(()=>document.fonts.ready);
    const resultado = await p.evaluate(()=>{
      const root=document.documentElement;
      const f=document.querySelectorAll('h1').length;
      const semNome=[...document.querySelectorAll('input:not([type=hidden]),textarea,select')].filter(c=>!c.labels.length).map(n=>n.id);
      return {largura:root.scrollWidth,espaco:root.clientWidth,titulos:f,semNome};
    });
    assert(resultado.largura<=resultado.espaco,nome+' '+w+' '+JSON.stringify(resultado));
    assert.equal(resultado.titulos,1);
    assert.deepEqual(resultado.semNome,[]);
    await p.screenshot({path:pasta+'/'+nome+'-'+w+'.png',fullPage:true});
    ok(nome+' '+w+' px sem rolagem horizontal, um h1 e controles rotulados');
  }
  async function capturas(nome) {
    await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    for(const w of [360,768,1280]) {
      await salvarTela(nome,w);
      const issues=await p.evaluate(async()=> (await axe.run(document,{runOnly:{type:'rule',values:['color-contrast','label','button-name','link-name','duplicate-id-aria','aria-valid-attr-value']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
      assert.deepEqual(issues,[],nome+' '+w+' '+JSON.stringify(issues));
    }
    ok(nome+' · contraste, rótulos e nomes acessíveis validados pelo axe');
  }
  try {
    await p.goto(pathToFileURL(path.resolve('docs/prototipo/prototipo.html')).href);
    assert.equal(await p.locator('#stage > section').count(),22);
    await link('Entrar').click();
    await nome('Olá, Lia');
    await link('Aluna').click();
    await link('Marcar como concluída').click();
    await nome('3 de 3 ações concluídas');
    ok('Protótipo navegável · entrada e conclusão de tarefa');
    await p.goto(base+'/login');
    await capturas('login');
    await p.keyboard.press('Tab');
    await p.keyboard.press('Tab');
    assert(await p.locator('#email').evaluate(e=>e===document.activeElement&&getComputedStyle(e).outlineStyle!=='none'));
    await p.keyboard.press('Tab');
    await p.keyboard.press('Shift+Tab');
    assert(await p.locator('#email').evaluate(e=>e===document.activeElement));
    await btn('Entrar').click();
    await nome('Preencha este campo.');
    await p.locator('#email[aria-invalid="true"]').waitFor();
    ok('Teclado, foco, retorno de campo e validação de login');
    await entrar('lia@example.org');
    await capturas('painel');
    await clicar(link('Gerenciar alunos'));
    await capturas('alunos');
    await p.fill('#busca','aNA');
    assert.equal(await p.locator('[data-aluno]:visible').count(),1);
    await p.fill('#busca','Ninguém');
    await nome('Nenhum aluno encontrado');
    await btn('Limpar busca').click();
    assert.equal(await p.locator('[data-aluno]:visible').count(),3);
    const ana=p.locator('[data-aluno="Ana Lima"]');
    await ana.getByRole('button',{name:'Excluir'}).click();
    await nome('Excluir Ana Lima?');
    assert(await btn('Cancelar').evaluate(e=>document.activeElement===e));
    await p.keyboard.press('Escape');
    await p.locator('dialog').waitFor({state:'hidden'});
    assert(await ana.getByRole('button').evaluate(e=>document.activeElement===e));
    ok('Pesquisa, estado vazio e cancelamento da exclusão com Escape');
    await clicar(ana.getByRole('link',{name:'Editar'}));
    await capturas('edicao');
    await p.fill('#meta_semanal_sessoes','0');
    await btn('Salvar alterações').click();
    assert(await p.locator('#meta_semanal_sessoes').evaluate(e=>e===document.activeElement));
    await p.locator('#erro-meta_semanal_sessoes').waitFor({state:'visible'});
    await salvarTela('erro-meta',360);
    await p.fill('#meta_semanal_sessoes','15');
    await p.setInputFiles('#edital',{name:'grande.pdf',mimeType:'application/pdf',buffer:Buffer.alloc(6291456)});
    await btn('Salvar alterações').click();
    await p.locator('#erro-edital').waitFor({state:'visible'});
    assert((await p.locator('#erro-edital').innerText()).includes('5 MB'));
    await p.setInputFiles('#edital',{name:'exemplo.pdf',mimeType:'application/pdf',buffer:await p.pdf()});
    await clicar(btn('Salvar alterações'));
    await nome('Meta semanal de 15 sessões.');
    await clicar(ana.getByRole('link',{name:'Editar'}));
    await nome('Ver Edital atual');
    await clicar(btn('Salvar alterações'));
    await clicar(ana.getByRole('link',{name:'Editar'}));
    await nome('Ver Edital atual');
    ok('Validação da meta, anexo de 6 MB bloqueado e PDF válido preservado');
    await clicar(link('Cancelar'));
    await clicar(link('Cadastrar aluno'));
    await capturas('cadastro');
    await p.fill('#nome','Diego Paz');
    await p.fill('#email','ana@example.org');
    await p.fill('#concurso_alvo','PM PE');
    await p.fill('#meta_semanal_sessoes','10');
    await p.fill('#data_inicio','2026-12-01');
    await p.selectOption('#plano','semestral');
    await clicar(btn('Cadastrar aluno'));
    await nome('Já existe um aluno');
    assert.equal(await p.inputValue('#nome'),'Diego Paz');
    await p.fill('#email','diego@example.org');
    const estados=await p.locator('form.cartao').evaluate(f=>{
      const b=f.querySelector('button[type=submit]');
      const segurar=e=>e.preventDefault();
      window.addEventListener('submit',segurar,{once:true});
      f.requestSubmit(b);
      const espera=b.disabled&&b.textContent.includes('Salvando');
      const freio=!f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
      window.dispatchEvent(new Event('pageshow'));
      return [espera,freio,!b.disabled];
    });
    assert.deepEqual(estados,[true,true,true]);
    await clicar(btn('Cadastrar aluno'));
    await nome('Aluno cadastrado com sucesso.');
    await p.locator('[data-aluno="Diego Paz"] button').click();
    await clicar(btn('Confirmar exclusão'));
    await nome('Cadastro de Diego Paz excluído.');
    assert.equal(await p.locator('[data-aluno="Diego Paz"]').count(),0);
    ok('E-mail duplicado, campos preservados, espera, segundo envio bloqueado e CRUD');
    await clicar(ana.getByRole('link',{name:'Planos'}));
    await capturas('historico');
    const alunoId=new URL(p.url()).searchParams.get("aluno");
    await nome('2 de 3 concluídas');
    await clicar(link('Reaproveitar pendência'));
    await capturas('novo-plano');
    assert((await p.inputValue('#acao-0')).includes('Direito Constitucional'));
    await p.fill('#prazo-0','2026-01-01');
    await btn('Salvar plano').click();
    await nome('Use uma data dentro do período do plano.');
    await p.fill('#prazo-0','2027-01-10');
    await btn('Adicionar ação').click();
    await p.fill('#acao-1','Revisar Física');
    await p.fill('#prazo-1','2027-01-11');
    await clicar(btn('Salvar plano'));
    await nome('Plano de Ana Lima registrado.');
    assert.equal(await p.locator('main section').count(),3);
    await nome('2 de 3 concluídas');
    ok('Novo plano com duas tarefas, validação do prazo, histórico e cópia da pendência');
    await clicar(btn('Sair'));
    await entrar('ana@example.org');
    await clicar(link('Meu plano de ação'));
    await capturas('minhas-acoes');
    const t=p.locator('article').first();
    await t.getByRole('checkbox').check();
    await t.locator('input[type=text]').fill('Consegui revisar.');
    await clicar(t.getByRole('button'));
    await nome('1 de 2 concluídas');
    await t.getByRole('checkbox').uncheck();
    await clicar(t.getByRole('button'));
    await nome('0 de 2 concluídas');
    await clicar(btn('Sair'));
    await entrar('bruno@example.org');
    await p.goto(base+'/planos?aluno='+alunoId);
    await nome('Ainda não há planos');
    assert.equal(await p.locator('.tarefa').count(),0);
    const proibido=await p.goto(base+'/alunos');
    assert.equal(proibido.status(),403);
    ok('Marcar, comentar e desmarcar, isolamento dos alunos e acesso restrito à equipe');
    assert.deepEqual(erros,[]);
    ok('Sem erros de script ou respostas 5xx');
  } finally {
    fs.writeFileSync(pasta+'/resultados.txt',checks.join('\n')+'\n'+erros.join('\n'));
    await p.screenshot({path:pasta+'/final.png',fullPage:true}).catch(()=>{});
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
