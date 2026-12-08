// Testes do assistente OPP em modo demonstração (js/ia/motor.js) e da base
// de conhecimento (ia/base-conhecimento.js). Executar: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const contexto = { window: {} };
vm.createContext(contexto);
for (const arq of ['js/trilhas.js', 'ia/base-conhecimento.js', 'js/ia/motor.js']) {
  vm.runInContext(readFileSync(join(raiz, arq), 'utf8'), contexto);
}
const { TRILHAS_OPP: trilhas, BASE_IA_OPP: base, MotorIAOPP: motor } = contexto.window;

// --- Base de conhecimento -------------------------------------------------
test('base: sem dados pessoais (CPF, CNPJ, e-mail, telefone pessoal)', () => {
  const texto = readFileSync(join(raiz, 'ia/base-conhecimento.js'), 'utf8');
  assert.doesNotMatch(texto, /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/, 'CPF');
  assert.doesNotMatch(texto, /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/, 'CNPJ');
  assert.doesNotMatch(texto, /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/, 'e-mail');
  assert.doesNotMatch(texto, /\(?\b[1-9]{2}\)?\s?9\d{4}-?\d{4}\b/, 'celular');
});

test('base: cada trecho cita lâmina existente e telas válidas do simulador', () => {
  assert.ok(base.trechos.length > 20);
  for (const t of base.trechos) {
    assert.ok(t.texto.trim(), `${t.id}: texto vazio`);
    assert.ok(existsSync(join(raiz, t.imagem)), `${t.id}: lâmina inexistente`);
    for (const tela of t.telas) {
      const trilha = trilhas[tela.tipo];
      assert.ok(trilha, `${t.id}: trilha ${tela.tipo}`);
      assert.ok(tela.passo >= 1 && tela.passo <= trilha.passos.length, `${t.id}: passo ${tela.passo}`);
      assert.match(trilha.passos[tela.passo - 1].imagem, new RegExp(`pag_${String(t.lamina).padStart(2, '0')}\.png$`));
    }
  }
});

test('base: pré-requisitos e atendimento apontam para trechos existentes', () => {
  const ids = new Set(base.trechos.map((t) => t.id));
  Object.values(base.prerequisitos).flat().forEach((id) => assert.ok(ids.has(id), id));
  assert.ok(ids.has(base.atendimento.trecho));
});

// --- Validação da pergunta ------------------------------------------------
test('validação: recusa pergunta vazia, longa e com dados pessoais', () => {
  assert.equal(motor.validarPergunta('').motivo, 'vazia');
  assert.equal(motor.validarPergunta('a'.repeat(501)).motivo, 'longa');
  assert.equal(motor.validarPergunta('meu cpf é 12345678900').motivo, 'dado_pessoal');
  assert.equal(motor.validarPergunta('CNPJ 12.345.678/0001-90 pode?').motivo, 'dado_pessoal');
  assert.equal(motor.validarPergunta('escreva para fulano@exemplo.com').motivo, 'dado_pessoal');
  assert.equal(motor.validarPergunta('ligue (61) 99999-9999').motivo, 'dado_pessoal');
  assert.ok(motor.validarPergunta('Como excluir uma OPP?').ok);
});

// --- Respostas do assistente ----------------------------------------------
const casos = [
  ['Como excluir uma OPP?', [25, 32]],
  ['Qual o horário para fazer OPP no Transferegov?', [6]],
  ['O mesmo usuário pode ser gestor financeiro e ordenador?', [4, 40]],
  ['Minha OPP ficou recusada banco expirada por tempo, o que faço?', [9, 47]],
  ['Como pagar um boleto vencido?', [30]],
  ['Como anexar a nota fiscal?', [23, 31]],
  ['A chave pix mudou, e agora?', [24]],
  ['Onde pego o código do lote?', [46]],
];
for (const [pergunta, laminas] of casos) {
  test(`assistente: "${pergunta}" responde com a lâmina certa`, () => {
    const r = motor.responderAssistente(pergunta, base);
    assert.equal(r.tipo, 'resposta');
    assert.ok(laminas.includes(r.fonte.lamina), `veio a lâmina ${r.fonte.lamina}`);
    assert.ok(r.texto.length > 20);
    // A resposta é composta só por texto do trecho citado (não improvisa).
    assert.ok(r.texto.split(/(?<=[.;])\s/).every((f) => r.trecho.texto.replace(/\n/g, ' ').includes(f.trim().replace(/^ATENÇÃO\s+/, ''))));
  });
}

for (const pergunta of ['Qual a capital da França?', 'Quanto custa um carro popular?', 'Me indique um bom restaurante']) {
  test(`assistente: fora do escopo "${pergunta}" recusa e encaminha`, () => {
    const r = motor.responderAssistente(pergunta, base);
    assert.equal(r.tipo, 'nao_localizado');
    assert.match(r.texto, /Não localizei essa informação no manual/);
    assert.match(r.encaminhamento, /0800 978 9008/);
  });
}

test('assistente: mantém contexto para "e depois?"', () => {
  const r1 = motor.responderAssistente('Como anexar a nota fiscal?', base);
  const r2 = motor.responderAssistente('e depois?', base, { ultimoTrecho: r1.trecho, ultimaPergunta: 'Como anexar a nota fiscal?' });
  assert.equal(r2.tipo, 'resposta');
  assert.match(r2.fonte.link, /passo=\d+/);
});

// --- Análise estruturada ---------------------------------------------------
test('análise: devolve os seis blocos com fonte e próximo passo', () => {
  const a = motor.analisarPergunta('Como o gestor financeiro autoriza a OPP?', base,
    { origem: 'opp_emissao.html?tipo=autorizar&passo=6', categoria: 'autorizar' });
  assert.equal(a.status, 'respondida');
  assert.match(a.entendimento.origem, /Autorizar Pagamento.*passo 6/);
  assert.ok(a.resposta.length > 0);
  assert.ok(a.fundamentos.length > 0 && a.fundamentos.every((f) => f.rotulo && f.link));
  assert.ok(a.prerequisitos.length > 0);
  assert.ok(a.proximoPasso && a.proximoPasso.link);
  assert.ok(a.limitacoes.length > 0);
  assert.ok(['alta', 'media'].includes(a.confianca.nivel));
});

test('análise: fora do escopo devolve "não localizado" com encaminhamento', () => {
  const a = motor.analisarPergunta('Qual a previsão do tempo para amanhã?', base, {});
  assert.equal(a.status, 'nao_localizado');
  assert.equal(a.confianca.nivel, 'nao_localizado');
  assert.match(a.encaminhamento, /portaldeservicos/);
});
