# Diagnóstico — Fase 0 (somente leitura)

**Projeto:** Mentor OPP — `marcelofernandesgarcia-dev/manual-opp`
**Data:** 08/12/2026
**Base analisada:** commit `742a221` (branch `main`), site publicado no GitHub Pages
**Método:** leitura integral de `index.html`, `opp_emissao.html` e `js/app.js`; sobreposição de cada área de clique sobre a lâmina correspondente; leitura das 49 lâminas; teste de status HTTP; teste no navegador (teclado, busca, parâmetro inválido).
**Matriz de links:** `docs/matriz-links.csv`

> Nenhum arquivo do site foi alterado nesta fase. Este documento e a matriz são os únicos arquivos criados.

---

## 0. Achado crítico — dados pessoais expostos publicamente (LGPD)

O repositório é **público** e o GitHub Pages serve **todos** os arquivos da pasta, não só os usados pelo site. Foram confirmados, por leitura das imagens, os itens abaixo, todos acessíveis por URL (HTTP 200):

| Arquivo(s) | Dado pessoal visível | Usado pelo site? |
|---|---|---|
| `MATERIAL DE APOIO/imagens/telas_nativas/` (capturas originais, 36 arquivos) | CPF em tela de login; nome + CPF + conta bancária de favorecido; CNPJ, nomes de cedente/sacado em boleto; listas de OPP com nomes | Não |
| `todas_as_telas/tela_oficial_pag_38.png` e `_45.png` | CPF completo + nome completo de usuário(a) do sistema | Não (estão no acervo publicado) |
| `imagens/telas/passo10_autorizar_gf.png` e `passo13_autorizar_od.png` | Os mesmos CPF e nome | Não (pasta da v1.0) |
| `slides/*.pptx` e `*.pdf` | Origem das capturas nativas; provável mesmo conteúdo `[PENDENTE: conferir o PDF página a página]` | Não |

Os dados também estão no **histórico do Git** desde o commit `a0f8a18` (13/11/2026). Apagar o arquivo hoje não os retira do histórico nem de cópias já baixadas.

**Recomendação:** tratar antes de qualquer outra correção. A forma de remoção (retirar da publicação, tarjar, reescrever o histórico) é decisão do responsável e pode envolver o encarregado de dados do órgão. Este diagnóstico não reproduz os dados.

---

## a) Inventário técnico

| Item | Situação |
|---|---|
| Stack | HTML5 + CSS3 + JavaScript puro (ES6), sem framework |
| Bibliotecas | Bootstrap 5.3.3 e Bootstrap Icons 1.11.3 carregados de CDN (jsDelivr), com SRI só no Bootstrap |
| Gerenciador de pacotes | Nenhum (não há `package.json`) |
| Build | Nenhum; arquivos servidos como estão |
| Deploy | GitHub Pages, branch `main`, raiz do repositório; última publicação a partir de `742a221` |
| Backend | Nenhum. Não há onde guardar chave de IA hoje |
| Testes / lint | Nenhum |
| Telas publicadas | 2 páginas (`index.html`, `opp_emissao.html`) + 4 trilhas no simulador via `?tipo=` |
| Versão antiga | `VERSAO_1.0_BASELINE/` continua publicada e navegável |
| Peso | 49 lâminas PNG 2000×1125, ~11 MB no total (~215 KB cada) |
| Indexação | `noindex, nofollow` nas duas páginas (não impede acesso direto) |

**Estrutura de pastas relevante**

```text
index.html               índice por intenção (4 cards + tabelas de tarefas)
opp_emissao.html         simulador único; a trilha vem de ?tipo=
js/app.js                triagem, busca e motor do simulador (passos e áreas de clique fixos no código)
css/style.css            estilos
MATERIAL DE APOIO/
  imagens/todas_as_telas/  49 lâminas — ÚNICA pasta usada pelo site
  imagens/telas/           25 imagens da v1.0 — não usadas
  imagens/telas_nativas/   36 capturas originais — não usadas, com dados pessoais
  imagens/fluxos/          vazia
  videos/, audios/         vazias (o README instrui a usá-las)
  slides/, *.pdf           material-fonte
  regras_planejamento/     regra de linguagem simples + 8 imagens de referência (sem dado pessoal)
VERSAO_1.0_BASELINE/     cópia da v1.0, publicada
```

---

## b) Mapa de telas

O site tem 2 páginas. As "telas" do fluxo são passos do simulador, cada um ligado a uma lâmina.

| Página / rota | Título | Posição no fluxo | Imagens | Saídas |
|---|---|---|---|---|
| `index.html` | Mentor de Pagamentos da Parceria (OPP) | Entrada | nenhuma | 6 botões para `opp_emissao.html?tipo=…`, Transferegov.br |
| `opp_emissao.html?tipo=login` | Primeiro Acesso: Login Gov.br e Localizar Parceria | Trilha 1 (5 passos) | pág. 10, 11, 12, 16, 17 | índice, outras trilhas |
| `opp_emissao.html?tipo=pix` (padrão) | Criar Ordem de Pagamento (Pix Agência e Conta) | Trilha 2 (7 passos) | pág. 19, 20, 21, 22, 23, 37, 46 | idem |
| `opp_emissao.html?tipo=boleto` | Criar Ordem de Pagamento (Boleto / Código de Barras) | Trilha 3 (5 passos) | pág. 27, 28, 29, 30, 31 | idem |
| `opp_emissao.html?tipo=erros` | Tratamento de Erros: Ordem Recusada por Tempo & Exclusão | Trilha 4 (3 passos) | pág. 09, 37, 25 | idem |

Cada passo mostra "Passo N de M", barra de progresso, botões **Voltar Passo** e **Recomeçar**. Ao fim, aparece a tela "Trilha Concluída" com volta ao menu.

**Lâminas que existem e não entram em nenhuma trilha:** 01–08 (capa, avisos, perfis, fluxograma, situações), 13–15 (CPF, senha, abertura da inclusão), 18 (ícone olho), 24 (sucesso da inclusão), 26, 32–36 (abertura e menu do GF), 38–45 (autorização do GF e todo o fluxo do Ordenador), 47–49 (aviso final, canais de dúvida, encerramento).

---

## c) Matriz de links

Ver `docs/matriz-links.csv` (54 linhas). Resumo:

- **Links internos:** 15 — todos HTTP 200. Nenhum link morto.
- **Links externos:** 4 distintos — todos HTTP 200.
- **Imagens do simulador:** 19 distintas — todas existem e respondem 200.
- **Problema de destino:** 2 links apontam para tela parecida (Autorizar → trilha Pix desde o passo 1; Excluir "Passo 3" → passo 1).
- **Áreas de clique fora do alvo:** 9 de 20 passos (ver seção e).
- **Parâmetro inválido** (`?tipo=autorizar`, por exemplo): mostra "Trilha Concluída" sem imagem.

---

## d) Grafo de navegação — esperado × real

**Fluxo esperado pelas lâminas oficiais:**
Login (10→11→12→13→14) → Inclusão (16→17→18→19→20→21→22→23→24) → Autorização GF (34→35→36→37→38→39) → Autorização OD (41→42→43→44→45→46) → Banco até 20h (47).

**Fluxo real:**

```text
index ─┬─ login:  10 → 11 → 12 → 16 → 17 → [fim]
       ├─ pix:    19 → 20 → 21 → 22 → 23 → 37 → 46 → [fim]
       ├─ boleto: 27 → 28 → 29 → 30 → 31 → [fim]
       └─ erros:  09 → 37 → 25 → [fim]
```

| Tipo | Ocorrência |
|---|---|
| Salto de etapa | login pula 13–14 (CPF e senha) e termina sem a 18; pix pula 24 e 33–36 entre a inclusão e o GF; pix pula 38–45 (autorização do GF e **todo** o Ordenador) antes do código do lote |
| Tela órfã | nenhuma página órfã; 30 lâminas sem uso (lista na seção b) |
| Beco sem saída | nenhum: toda tela tem volta ao índice. Trilha inválida termina num falso "concluído" |
| Ciclo | nenhum indevido (só "Repetir Trilha") |
| Card sem trilha própria | "Autorizar Pagamento" não tem trilha; leva à trilha Pix |
| Encadeamento | trilhas não se ligam: ao concluir o login, não há "próxima trilha: criar pagamento" |

---

## e) Inventário de imagens (passo a passo)

| Trilha / passo | Lâmina | Texto × imagem | Área de clique |
|---|---|---|---|
| pix 1 | 19 | confere | OK (Incluir) |
| pix 2 | 20 | confere | OK (Pix Agência e Conta) |
| pix 3 | 21 | confere | OK (Próximo) |
| pix 4 | 22 | manda clicar em "Próximo", que não existe na lâmina | **fora do alvo** (área vazia) |
| pix 5 | 23 | confere | OK (Salvar) |
| pix 6 | 37 | confere | OK (Avançar) |
| pix 7 | 46 | confere | OK (Fechar) |
| boleto 1 | 27 | confere | OK (Código de Barras) |
| boleto 2 | 28 | confere | OK (Próximo) |
| boleto 3 | 29 | cita Vencimento e Valor; o destaque cobre outra área | **fora do alvo** (Próximo inexistente) |
| boleto 4 | 30 | confere | OK (Sim) |
| boleto 5 | 31 | confere | OK (Salvar) |
| login 1 | 10 | confere | **fora do alvo** (cai na barra de serviços) |
| login 2 | 11 | confere | **parcial** (metade do card, invade o vizinho) |
| login 3 | 12 | confere | **fora do alvo** (botão está no canto superior direito) |
| login 4 | 16 | 3 cliques resumidos em 1 | **fora do alvo** (acima do ícone ☰) |
| login 5 | 17 | confere | **fora do alvo** (campo e botão em outro lugar) |
| erros 1 | 09 | lâmina sem botão; texto cita "Avançar" | sobre texto/área vazia |
| erros 2 | 37 | **não confere**: lâmina é a seleção do GF; texto manda abrir a ordem pelo lápis | sobre o selo "Incluída" |
| erros 3 | 25 | **não confere**: texto fala em botão "Excluir" no rodapé; lâmina mostra lixeira na coluna Ações | **fora do alvo** |

**Texto alternativo:** toda imagem tem `alt`, mas o texto é genérico ("Simulação Transferegov.br: Passo 2 de 5: …"); não descreve o que a tela mostra nem onde está o elemento a clicar.

**Imagens desatualizadas ou sem uso:** `imagens/telas/` (25) e `telas_nativas/` (36) não são usadas; pastas `fluxos/`, `videos/`, `audios/` vazias.

**Textos sem fonte nas lâminas** `[PENDENTE: confirmar fonte]`:
- "O dinheiro continua seguro na conta" (erros 1) e "o saldo não sai da conta" (índice).
- URL simulada na barra do navegador `transferegov.sistema.gov.br/gestaodeparcerias/opp` (texto, não link).

---

## f) Defeitos priorizados

### Bloqueia o usuário
1. **Dados pessoais públicos** (seção 0).
2. **Fluxo de autorização incompleto:** a trilha Pix vai da seleção do GF direto ao código do lote, sem a autorização do GF nem nenhuma tela do Ordenador. O card "Autorizar Pagamento" não tem trilha própria.
3. **Áreas de clique fora do alvo** em 5 passos (login 1, 3, 4, 5; erros 3): o usuário clica no elemento indicado pela lâmina e recebe "clique errado".
4. **Exclusão ensinada de forma errada:** a trilha manda procurar um botão "Excluir" no rodapé; a lâmina oficial mostra a lixeira na coluna Ações.
5. **Teclado:** os 4 cards do índice não abrem com Enter/Espaço; após cada clique no simulador o foco vai para o início da página.

### Confunde
6. Passos que mandam clicar em botão inexistente (pix 4, boleto 3) e passo com imagem trocada (erros 2).
7. Login sem CPF/senha (13–14) e sem abrir a parceria (18).
8. Busca do índice filtra linhas de painéis ocultos: buscar "boleto" com o card "Primeiro Acesso" ativo não mostra nada e não avisa.
9. "Excluir ordem — Passo 3" abre no passo 1.
10. `?tipo=` inválido mostra "Trilha Concluída".
11. Versão 1.0 antiga publicada em paralelo.
12. Avanço automático em 1,8 s no "Observar" (pode ser rápido para leitura).

### Cosmético
13. Abas do índice sem nome acessível; campo de busca só com placeholder (sem rótulo).
14. Diálogo de conclusão com `aria-modal` sem gestão de foco.
15. Botão "Copiar código do lote" sem tratamento de falha da área de transferência.
16. Numeração das trilhas no comentário de `app.js` difere da interface.
17. README desatualizado (cita `createOfficialMockScreen`, pastas de vídeo/áudio, "zero dependências").
18. Nota `02` do cofre (matriz das 49 telas) não corresponde às lâminas reais.

---

## g) Conformidade com as diretrizes do responsável (para decisão)

| Diretriz | Situação |
|---|---|
| Design System gov.br | Não usado (Bootstrap). Barra gov.br e VLibras ausentes |
| Biblioteca crítica em CDN | Bootstrap via jsDelivr |
| Backend para chave de IA | Inexistente (GitHub Pages é estático) |
| Testes automatizados | Inexistentes |

---

## h) Insumos para a Fase 2 (sem decisão)

- A base de conhecimento da IA pode partir das 49 lâminas e dos textos do site; as lâminas 02–08, 47 e 48 trazem as regras (Gov.br Ouro, perfis, horários, situações da OPP, prazo das 20h).
- A lâmina 48 traz o canal oficial de encaminhamento (Central de Atendimento e portal de serviços), útil para a resposta "não localizei no manual".
- O site não tem servidor: a Fase 2 exige um provedor com função serverless além do GitHub Pages.

---

## Próximo passo

Aguardar validação do responsável sobre:
1. o tratamento dos dados pessoais (seção 0);
2. o escopo da Fase 1 (quais lâminas incluir em cada trilha; criação da trilha de autorização);
3. os itens marcados `[PENDENTE]`.
