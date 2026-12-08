"""
Gera ia/base-conhecimento.js a partir do texto das lâminas do tutorial OPP
(PPTX oficial da DTPAR) e dos passos das trilhas (js/trilhas.js).

O PPTX fica só na cópia local do responsável (contém dados pessoais nas
imagens e não é publicado; ver .gitignore). Este script lê apenas o TEXTO
das lâminas, aplica o filtro de dados pessoais e interrompe a geração se
encontrar CPF, CNPJ, e-mail ou telefone pessoal.

Uso (na raiz do projeto):  python scripts/gerar-base.py
Requisitos: Python 3.10+, python-pptx, Node.js (para ler js/trilhas.js).
"""
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PPTX = RAIZ / 'MATERIAL DE APOIO' / 'slides' / '2. Tutorial - OPP_Ordem de Pagamento da Parceria_Módulo Gestão de Parcerias.pptx'
SAIDA = RAIZ / 'ia' / 'base-conhecimento.js'
IMG = 'MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_{:02d}.png'

# --- Parâmetros da base (editar aqui, não no código) -----------------------
# Título de seção de cada lâmina (descreve o assunto da lâmina).
SECOES = {
    2: 'Fases da OPP e conta gov.br Ouro', 3: 'Perfis e funcionalidades', 4: 'Atribuição de perfis',
    5: 'Conta bancária regularizada', 6: 'Horário de operação no Transferegov.br', 8: 'Situações da OPP',
    9: 'Passo a passo e prazo das 20h', **{n: 'Login' for n in range(10, 15)},
    **{n: 'Inclusão da OPP' for n in range(15, 32)}, 25: 'Exclusão da OPP', 32: 'Exclusão da OPP',
    **{n: 'Autorização do Gestor Financeiro' for n in range(33, 40)},
    **{n: 'Autorização do Ordenador de Despesas' for n in range(40, 47)},
    27: 'Inclusão por boleto (código de barras)', 28: 'Inclusão por boleto (código de barras)',
    29: 'Inclusão por boleto (código de barras)', 30: 'Inclusão por boleto (código de barras)',
    31: 'Inclusão por boleto (código de barras)',
    47: 'Autorização no banco até as 20h', 48: 'Dúvidas e atendimento',
}
# Categorias usadas no filtro da análise.
CATEGORIAS = {
    'acesso': [2, 3, 4, 10, 11, 12, 13, 14],
    'criar': list(range(15, 33)),
    'autorizar': list(range(33, 48)),
    'erros': [8, 9, 25, 32, 38, 45, 47],
    'regras': [2, 3, 4, 5, 6, 8, 9, 24, 30, 40, 47, 48],
}
# Lâminas sem texto útil (capa, fluxograma só em imagem, encerramento, transição).
IGNORAR = {1, 7, 26, 49}
# Pré-requisitos por categoria: lâminas que os afirmam.
PREREQUISITOS = {'acesso': [2], 'criar': [15, 5, 6], 'autorizar': [33, 40, 6], 'erros': [8], 'regras': [2]}
LAMINA_ATENDIMENTO = 48

RUIDO = re.compile(r'^(DIRETORIA D ?E TRANSFER.*|\d+|CONTINUA NA TELA SEGUINTE|CONTINUAÇÃO DA TELA ANTERIOR|'
                   r'LOGIN|INCLUSÃO|INCUSÃO|GF OPP|OD OPP|PERFIS|FUNCIONALIDADES|FLUXOGRAMA)$')

# Filtro de dados pessoais (LGPD). O telefone 0800 institucional não casa com o padrão pessoal.
PADROES_PESSOAIS = {
    'CPF': re.compile(r'\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b'),
    'CNPJ': re.compile(r'\b\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\b'),
    'e-mail': re.compile(r'\b[\w.+-]+@[\w-]+\.[\w.-]+\b'),
    'telefone': re.compile(r'\(?\b[1-9]{2}\)?\s?9?\d{4}-?\d{4}\b'),
}


def textos(shapes):
    for s in shapes:
        if s.shape_type == 6:  # grupo
            yield from textos(s.shapes)
        if s.has_text_frame:
            t = ' '.join(' '.join(p.text for p in s.text_frame.paragraphs).split())
            if t:
                yield t
        if getattr(s, 'has_table', False) and s.has_table:
            for linha in s.table.rows:
                celulas = [' '.join(c.text.split()) for c in linha.cells if c.text.strip()]
                if celulas:
                    yield '; '.join(celulas)


def ler_trilhas():
    codigo = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.TRILHAS_OPP))"
    r = subprocess.run(['node', '-e', codigo, str(RAIZ / 'js' / 'trilhas.js')],
                       capture_output=True, text=True, encoding='utf-8', check=True)
    return json.loads(r.stdout)


def conferir_dados_pessoais(texto, onde):
    for nome, padrao in PADROES_PESSOAIS.items():
        if padrao.search(texto):
            sys.exit(f'Geração interrompida: possível {nome} em {onde}. Revise o material antes de publicar.')


def main():
    from pptx import Presentation  # dependência só do gerador, não do site

    if not PPTX.exists():
        sys.exit(f'PPTX não encontrado: {PPTX}')
    trilhas = ler_trilhas()

    telas = {}  # lâmina -> passos do simulador que a usam
    for tipo, trilha in trilhas.items():
        for i, passo in enumerate(trilha['passos'], 1):
            n = int(re.search(r'pag_(\d+)', passo['imagem']).group(1))
            telas.setdefault(n, []).append({'tipo': tipo, 'passo': i, 'titulo': passo['titulo'],
                                             'link': f'opp_emissao.html?tipo={tipo}&passo={i}'})

    trechos = []
    for n, lamina in enumerate(Presentation(str(PPTX)).slides, 1):
        if n in IGNORAR:
            continue
        linhas = [t for t in textos(lamina.shapes) if not RUIDO.match(t)]
        texto = '\n'.join(linhas).strip()  # uma linha por caixa de texto da lâmina
        if not texto:
            continue
        conferir_dados_pessoais(texto, f'lâmina {n}')
        trechos.append({
            'id': f'lamina-{n:02d}',
            'lamina': n,
            'secao': SECOES.get(n, 'Tutorial OPP'),
            'categorias': [c for c, ls in CATEGORIAS.items() if n in ls],
            'texto': texto,
            'imagem': IMG.format(n),
            'telas': telas.get(n, []),
        })

    atendimento = next(t for t in trechos if t['lamina'] == LAMINA_ATENDIMENTO)
    base = {
        'versao': date.today().isoformat(),
        'fonte': 'Tutorial OPP - Ordem de Pagamento da Parceria, Módulo Gestão de Parcerias (DTPAR/SEGES/MGI)',
        'trechos': trechos,
        'trilhas': {k: {'titulo': v['titulo'], 'passos': [p['titulo'] for p in v['passos']]} for k, v in trilhas.items()},
        'prerequisitos': {c: [f'lamina-{n:02d}' for n in ls] for c, ls in PREREQUISITOS.items()},
        'atendimento': {'trecho': atendimento['id'], 'telefone': '0800 978 9008',
                        'horario': 'segunda a sexta, das 8h às 18h (horário de Brasília)',
                        'portal': 'https://portaldeservicos.gestao.gov.br/'},
    }
    cabecalho = ('/* Base de conhecimento do assistente OPP. ARQUIVO GERADO por scripts/gerar-base.py\n'
                 ' * a partir do texto das lâminas oficiais e de js/trilhas.js. Não editar à mão. */\n')
    SAIDA.write_text(cabecalho + 'window.BASE_IA_OPP = ' + json.dumps(base, ensure_ascii=False, indent=1) + ';\n',
                     encoding='utf-8', newline='\n')
    print(f'{len(trechos)} trechos gravados em {SAIDA.relative_to(RAIZ)}')


if __name__ == '__main__':
    main()
