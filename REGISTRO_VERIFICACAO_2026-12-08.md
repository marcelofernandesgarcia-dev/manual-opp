# REGISTRO DE VERIFICAÇÃO - 08/12/2026

**Projeto:** Mentor de Intenções OPP (Ordens de Pagamento das Parcerias)  
**Órgão / Unidade:** DTPAR / MGI - Transferegov.br  
**Data do Registro:** 08/12/2026  
**Status:** VERIFICADO - PUBLICAÇÃO ATIVA E ATUALIZADA  

---

## 1. Regras de negócio confirmadas pelo responsável do projeto

| Regra | Definição confirmada | Onde estava divergente |
|---|---|---|
| Nível da conta Gov.br | Somente **Nível Ouro** | Cofre Obsidian (nota 00 e 03) dizia "Prata ou Ouro" — corrigido |
| Prazo bancário das 20h00 | Somente o **Ordenador de Despesa (OD)** autoriza no banco até as 20h00 do mesmo dia | Cofre Obsidian (nota 03) dizia "GF e OD concomitantemente" — corrigido |
| Ordem recusada por tempo | Nova OPP só pode ser emitida no **dia útil seguinte** | README não mencionava — incluído |

O site publicado (`index.html`, `opp_emissao.html`, `js/app.js`) já estava coerente com as duas primeiras regras.

## 2. Verificação do link de produção

- **Endereço:** `https://marcelofernandesgarcia-dev.github.io/manual-opp/`
- **Resultado:** HTTP 200 em `index.html`, `opp_emissao.html`, `css/style.css` e `js/app.js`.
- **Integridade:** os quatro arquivos publicados são idênticos, byte a byte, aos arquivos locais.
- **Última publicação antes deste registro:** build concluído em 17/11/2026, a partir do commit `262d279`.
- **Não verificado:** as imagens das 49 lâminas não foram conferidas individualmente.

## 3. Pendência registrada

- Incluir a expressão "no dia útil seguinte" nos textos do site sobre ordem recusada por tempo:
  `index.html` (linha 64), `opp_emissao.html` (linhas 63 e 237) e `js/app.js` (linha 487).
  Adiada por decisão do responsável em 08/12/2026.

## 4. Rastreabilidade nos Ambientes

- **Local:** `MANUAL OPP` (Git branch `main`).
- **GitHub:** `https://github.com/marcelofernandesgarcia-dev/manual-opp`.
- **Obsidian:** cofre Cerebro Pessoal, `Projetos/mentor-opp-transferegov/` (notas 00, 03 e 04 atualizadas).
