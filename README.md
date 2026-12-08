# Portal de Tutoriais e Simulações - Módulo OPP (DTPAR / Transferegov.br)

Portal estático, responsivo e acessível (WCAG 2.1 AA) para capacitação e micro-learning operacional do módulo de **Ordens de Pagamento das Parcerias (OPP)** do Transferegov.br.

🌐 **Acesso em Produção (GitHub Pages):**  
👉 [https://marcelofernandesgarcia-dev.github.io/manual-opp/](https://marcelofernandesgarcia-dev.github.io/manual-opp/)  
*(Protegido com diretiva `noindex, nofollow` para privacidade contra robôs de busca).*

---

## 🚀 Versão 2.1 (Novidades e Mobile UX)
- **49 Lâminas Oficiais DTPAR:** 100% integradas e navegáveis em alta definição.
- **Ergonomia Mobile (WCAG 2.5.5):** Hitbox tátil de 48px, carrossel de trilhas deslizante e aviso animado de rotação de tela.
- **Modo Tela Cheia:** Botão de visualização imersiva para celulares em modo paisagem e apresentações em monitores.
- **Zero Dependências:** 100% estático (HTML5, CSS3, Vanilla JS), seguro e imune a bloqueios de rede.

---

## 📁 Estrutura de Pastas

```text
MANUAL OPP/
│
├── index.html              # Índice Mestre com as 4 fases e busca instantânea
├── opp_emissao.html        # Modelo padrão de Tarefa / Micro-learning / Simulação
├── README.md               # Este guia técnico e instrucional
│
├── css/
│   └── style.css           # Estilos complementares, acessibilidade (WCAG) e hotspots
│
├── js/
│   ├── trilhas.js          # Dados das 5 trilhas (lâmina, texto, áreas de clique)
│   └── app.js              # JavaScript ES6+ puro (índice, busca e motor do simulador)
│
├── tests/
│   └── trilhas.test.mjs    # Conferência automática dos dados das trilhas
│
├── docs/                   # Diagnóstico da Fase 0 e matriz de links
│
└── MATERIAL DE APOIO/      # Repositório de mídias e documentos instrucionais
    ├── videos/             # Vídeos instrucionais (MP4 ou WebM)
    ├── imagens/
    │   ├── todas_as_telas/ # 49 lâminas oficiais usadas pelo simulador
    │   └── fluxos/         # Infográficos e diagramas de fluxo em alta resolução
    └── audios/             # Narrações e podcasts explicativos
```

> **Material-fonte fora do repositório (LGPD):** os PDFs e o PPTX do tutorial, as capturas originais (`imagens/telas_nativas/`) e as imagens da v1.0 (`imagens/telas/`) contêm dados pessoais e ficam apenas na cópia local do responsável (ver `.gitignore`).

---

## 🏛️ Regras de Negócio Oficiais Incorporadas

Conforme documentado no manual oficial da DTPAR e no [Portal Transferegov.br](https://www.gov.br/transferegov/pt-br):

1. **Gov.br Nível OURO:** Obrigatório para todos os perfis realizarem operações financeiras.
2. **Segregação de Funções:** Um mesmo usuário **não pode** atuar simultaneamente como Gestor Financeiro (GF) e Ordenador de Despesas (OD) da mesma parceria.
3. **Janela Operacional no Transferegov.br:** Das **07h00 às 19h30** (segunda a sexta, horário de Brasília).
4. **Janela Bancária:** O Ordenador de Despesas deve efetivar a autorização no Gerenciador Financeiro / App do Banco até as **20h00** do mesmo dia. Depois desse horário, o banco recusa a ordem por tempo e uma nova OPP só pode ser emitida no **dia útil seguinte**.
5. **Abertura de Poupança (Banco do Brasil):** É indispensável certificar junto à agência do BB que a conta poupança anexa à conta vinculada foi aberta para que haja regularização sistêmica.

---

## 🎯 Como Substituir os Mocks pelos Seus Materiais Finais

### 1. Inserir Vídeo Instrucional (`opp_emissao.html` - Seção 1)
Copie o vídeo para `MATERIAL DE APOIO/videos/tutorial_opp.mp4` e atualize a tag:
```html
<video class="w-100 rounded" controls>
  <source src="MATERIAL DE APOIO/videos/tutorial_opp.mp4" type="video/mp4">
  Seu navegador não suporta vídeos HTML5.
</video>
```

### 2. Editar os passos das trilhas (`js/trilhas.js`)
Cada trilha (`login`, `pix`, `boleto`, `autorizar`, `erros`) é uma lista de passos. Cada passo usa uma lâmina de `MATERIAL DE APOIO/imagens/todas_as_telas/` e áreas em % da lâmina. O número "Passo N de M" e as contagens do índice são calculados a partir desta lista.
```javascript
{
  titulo: "Iniciar Pagamento",
  imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_19.png",
  alt: "Descrição da lâmina para leitor de tela",
  observar: { texto: "...", area: { top: 50, left: 20, width: 40, height: 10, dica: "..." } }, // opcional
  agir: { texto: "...", area: { top: 45.2, left: 87.2, width: 5.8, height: 7.5, dica: "Clique em: Incluir" } }
  // ou, quando a lâmina não tem botão a clicar: continuar: { texto: "..." }
}
```
Endereços úteis: `opp_emissao.html?tipo=autorizar` abre uma trilha; `&passo=N` abre direto no passo N.

---

## 🚀 Como Executar Localmente
O portal não requer Node.js, PHP nem banco de dados. Dê duplo clique em `index.html` ou execute via terminal:
```bash
python -m http.server 8000
```
E acesse `http://localhost:8000`.

## ✅ Como Rodar os Testes
Com Node.js 18 ou superior, na raiz do projeto (sem instalar dependências):
```bash
node --test
```
O teste confere, em cada passo, se a lâmina existe, se as áreas cabem na lâmina, se há uma única forma de avançar e se as contagens de passos do HTML batem com `js/trilhas.js`.
