// Conferência dos dados das trilhas do simulador (js/trilhas.js).
// Executar na raiz do projeto: node --test
// Usa apenas módulos nativos do Node (sem dependências).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

function carregarTrilhas() {
  const contexto = { window: {} };
  vm.runInNewContext(readFileSync(join(raiz, 'js', 'trilhas.js'), 'utf8'), contexto);
  return contexto.window.TRILHAS_OPP;
}

const trilhas = carregarTrilhas();

function conferirArea(area, onde) {
  assert.ok(area, `${onde}: área ausente`);
  for (const k of ['top', 'left', 'width', 'height']) {
    assert.equal(typeof area[k], 'number', `${onde}: ${k} deve ser número`);
    assert.ok(area[k] >= 0, `${onde}: ${k} negativo`);
  }
  assert.ok(area.width > 0 && area.height > 0, `${onde}: área sem tamanho`);
  assert.ok(area.left + area.width <= 100.5, `${onde}: área passa da borda direita`);
  assert.ok(area.top + area.height <= 100.5, `${onde}: área passa da borda inferior`);
  assert.ok(typeof area.dica === 'string' && area.dica.trim(), `${onde}: dica vazia`);
}

test('o arquivo define ao menos uma trilha', () => {
  assert.ok(trilhas && Object.keys(trilhas).length > 0);
});

for (const [chave, trilha] of Object.entries(trilhas)) {
  test(`trilha "${chave}": título, passos e próxima trilha`, () => {
    assert.ok(trilha.titulo && trilha.titulo.trim(), 'título vazio');
    assert.ok(Array.isArray(trilha.passos) && trilha.passos.length > 0, 'sem passos');
    if (trilha.proxima !== undefined) {
      assert.ok(trilhas[trilha.proxima], `próxima trilha "${trilha.proxima}" não existe`);
      assert.notEqual(trilha.proxima, chave, 'próxima trilha aponta para ela mesma');
    }
  });

  trilha.passos.forEach((passo, i) => {
    const onde = `${chave} passo ${i + 1}`;
    test(`${onde}: lâmina, texto alternativo e forma de avançar`, () => {
      assert.ok(passo.titulo && passo.titulo.trim(), `${onde}: título vazio`);
      assert.ok(existsSync(join(raiz, passo.imagem)), `${onde}: imagem não encontrada (${passo.imagem})`);
      assert.match(passo.imagem, /^MATERIAL DE APOIO\/imagens\/todas_as_telas\//, `${onde}: imagem fora da pasta publicada`);
      if (passo.alt !== undefined) {
        assert.ok(passo.alt.trim(), `${onde}: texto alternativo vazio`);
      }
      // Todo passo precisa de uma forma de avançar, e só uma.
      assert.ok(Boolean(passo.agir) !== Boolean(passo.continuar), `${onde}: deve ter "agir" ou "continuar" (só um)`);
      if (passo.agir) {
        assert.ok(passo.agir.texto && passo.agir.texto.trim(), `${onde}: texto de agir vazio`);
        conferirArea(passo.agir.area, `${onde} (agir)`);
      }
      if (passo.continuar) {
        assert.ok(passo.continuar.texto && passo.continuar.texto.trim(), `${onde}: texto de continuar vazio`);
      }
      if (passo.observar) {
        assert.ok(passo.observar.texto && passo.observar.texto.trim(), `${onde}: texto de observar vazio`);
        conferirArea(passo.observar.area, `${onde} (observar)`);
      }
    });
  });
}

// O HTML traz a contagem de passos como texto inicial (sem JavaScript);
// ela precisa bater com o número real de passos de cada trilha.
for (const pagina of ['index.html', 'opp_emissao.html']) {
  test(`${pagina}: contagem de passos igual à das trilhas`, () => {
    const html = readFileSync(join(raiz, pagina), 'utf8');
    for (const m of html.matchAll(/data-contagem="(\w+)">(\d+) passos?</g)) {
      const trilha = trilhas[m[1]];
      assert.ok(trilha, `${pagina}: trilha "${m[1]}" não existe`);
      assert.equal(Number(m[2]), trilha.passos.length, `${pagina}: contagem de "${m[1]}"`);
    }
  });
}
