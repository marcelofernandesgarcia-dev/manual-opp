# REGISTRO DE REESCRITA DO HISTÓRICO GIT - 08/12/2026 (LGPD)

**Projeto:** Mentor de Intenções OPP (Ordens de Pagamento das Parcerias)  
**Órgão / Unidade:** DTPAR / MGI - Transferegov.br  
**Data do Registro:** 08/12/2026  
**Decisão:** aprovada pelo responsável do projeto em 08/12/2026  

---

## 1. Motivo

O repositório público e o GitHub Pages expunham material-fonte com dados pessoais (CPF, nome, CNPJ e dados bancários) em capturas de tela, apresentações e PDFs. Os arquivos foram retirados da publicação e as lâminas 38 e 45 foram tarjadas; esta reescrita retira os dados também do histórico de commits. Este registro não reproduz os dados.

## 2. O que mudou no histórico

- Removidos de todos os commits: `MATERIAL DE APOIO/imagens/telas_nativas/`, `MATERIAL DE APOIO/imagens/telas/`, `MATERIAL DE APOIO/slides/`, `MATERIAL DE APOIO/*.pdf` e `VERSAO_1.0_BASELINE/MATERIAL DE APOIO/*.pdf`.
- Substituídas pela versão tarjada, em todos os commits: lâminas 38 e 45 (`todas_as_telas/`) e `passo10`/`passo13` da v1.0.
- O commit das tarjas ficou vazio após a reescrita e deixou de existir.
- Os arquivos do site publicado não mudaram.
- Ferramenta: `git filter-branch --index-filter --prune-empty` (nativa do Git). Backup prévio em bundle mantido apenas na cópia local do responsável.

## 3. Correspondência de commits (antigo → novo)

| Antigo | Novo | Mensagem |
|---|---|---|
| `a0f8a18` | `2b6177d` | feat(opp): versão 2.0 |
| `084534d` | `6644ff6` | chore: preserva arquivos de versão 1.0 |
| `94f4019` | `02cf2d7` | style(mobile): dica de orientação paisagem |
| `b6f3ae7` | `d11afb6` | docs: registro de entrega da versão 2.0 |
| `975e916` | `7248fdb` | feat(security): noindex nofollow |
| `9e9038c` | `64eae97` | feat(mobile): touch target, seletor, tela cheia |
| `77235dd` | `5bb3d40` | feat(ux): aviso de rotação de tela |
| `262d279` | `8587d84` | docs: registro de entrega v2.1 |
| `742a221` | `f6f61b6` | docs: regras confirmadas e verificação do link |
| `b07c096` | `c953893` | fix(lgpd): retira material-fonte |
| `a4ee832` | — | fix(lgpd): tarjas (incorporado aos commits acima) |

Hashes antigos citados em registros anteriores (por exemplo, `REGISTRO_VERIFICACAO_2026-12-08.md`) devem ser lidos por esta tabela.

## 4. Verificação

- Nenhum commit da branch `main` contém os caminhos retirados nem as imagens sem tarja.
- O conteúdo final da branch é idêntico ao anterior à reescrita.
- GitHub Pages republicado a partir de `c953893`; site disponível; capturas originais respondem 404.

## 5. Pendência

O GitHub continua servindo commits antigos pelo hash em "visões em cache" (verificado: o commit antigo `a0f8a18` ainda abre e permite baixar uma captura original). Segundo a documentação do GitHub ("Removing sensitive data from a repository"), a retirada dessas cópias exige chamado ao GitHub Support (https://support.github.com), informando o repositório, o primeiro commit alterado (`a0f8a18`), o número de pull requests afetados (zero) e o tipo de dado, sem reproduzir os valores. O chamado só pode ser aberto pelo responsável.
