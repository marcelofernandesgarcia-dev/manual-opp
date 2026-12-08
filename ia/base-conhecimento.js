/* Base de conhecimento do assistente OPP. ARQUIVO GERADO por scripts/gerar-base.py
 * a partir do texto das lâminas oficiais e de js/trilhas.js. Não editar à mão. */
window.BASE_IA_OPP = {
 "versao": "2026-12-08",
 "fonte": "Tutorial OPP - Ordem de Pagamento da Parceria, Módulo Gestão de Parcerias (DTPAR/SEGES/MGI)",
 "trechos": [
  {
   "id": "lamina-02",
   "lamina": 2,
   "secao": "Fases da OPP e conta gov.br Ouro",
   "categorias": [
    "acesso",
    "regras"
   ],
   "texto": "ATENÇÃO Para realizar qualquer operação financeira, é necessário ter conta Gov.br - nível OURO. No Transferegov.br, a Ordem de Pagamento da Parceria (OPP) passa por três grandes fases: INCLUSÃO; AUTORIZAÇÃO pelo Gestor Financeiro - OPP; e AUTORIZAÇÃO pelo Ordenador de Despesas - OPP. Após o sucesso das três fases no Transferegov.br, o Ordenador de Despesas - OPP deve realizar uma última autorização no sistema bancário (internet banking ou app), até as 20h, do mesmo dia em que autorizou no Transfegov.br.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_02.png",
   "telas": []
  },
  {
   "id": "lamina-03",
   "lamina": 3,
   "secao": "Perfis e funcionalidades",
   "categorias": [
    "acesso",
    "regras"
   ],
   "texto": "PERFIS E FUNCIONALIDADES (o usuário deve ter conta Gov.br nível OURO)\nOperador Recebedor - GF- Operador Financeiro - OPP; Gestor Recebedor - GF- Gestor Financeiro - OPP; Gestor Recebedor - GF- Ordenador de Despesas - OPP\nIncluir OPP (Transferegov.br)\nAutorizar Gestor Financeiro - OPP (Transferegov.br)\nAutorizar Ordenador de Despesas - OPP (Transferegov.br); Sim, depois de autorizada pelo Gestor Financeiro\nAutorizar no sistema bancário; Sim, depois de autorizada no Transferegov.br",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_03.png",
   "telas": []
  },
  {
   "id": "lamina-04",
   "lamina": 4,
   "secao": "Atribuição de perfis",
   "categorias": [
    "acesso",
    "regras"
   ],
   "texto": "No que se refere ao perfil Ordenador de Despesas - OPP, a atribuição desse usuário a uma conta bancária específica da parceira deve ser feita pelo Cadastrador. Para saber como o Cadastrador deve fazer tal atribuição, consulte o tutorial no link https://www.gov.br/transferegov/pt-br/manuais/transferegov/gestao-de-parcerias/ordenador-de-despesas_modulo-gestao-de-parcerias.pdf/@@display-file/file . Para os demais perfis (Operador de Despesas - OPP e Gestor Financeiro - OPP), basta a atribuição simples no módulo CADASTRO, sem necessidade de vínculo a uma parceria específica. Observação: um mesmo usuário não pode figurar como Gestor Financeiro - OPP e Ordenador de Despesas - OPP de uma mesma parceria.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_04.png",
   "telas": []
  },
  {
   "id": "lamina-05",
   "lamina": 5,
   "secao": "Conta bancária regularizada",
   "categorias": [
    "regras"
   ],
   "texto": "ATENÇÃO Para realizar uma Ordem de Pagamento da Parceria, é necessário que a conta bancária esteja efetivamente aberta e regularizada. Assim, verifique junto à instituição bancária se há contas anexas à principal (tais como conta poupança) que também precisam de regularização para serem movimentadas. Especificamente no caso do Banco do Brasil (BB), o Recebedor do recurso (Proponente) precisa garantir, junto à sua respectiva agência bancária, que a conta poupança vinculada à conta da parceria foi efetivamente aberta. Caso a conta poupança não tenha sido aberta, o sistema do BB não comunicará ao Transferegov.br a regularização da conta da parceria.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_05.png",
   "telas": []
  },
  {
   "id": "lamina-06",
   "lamina": 6,
   "secao": "Horário de operação no Transferegov.br",
   "categorias": [
    "regras"
   ],
   "texto": "ATENÇÃO A Ordem de Pagamento da Parceria (OPP) pode ser realizada no Transferegov.br (desde a inclusão até a autorização pelo Ordenador de Despesas - OPP) de segunda a sexta-feira, das 07h00 às 19h30 (horário de Brasília).",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_06.png",
   "telas": []
  },
  {
   "id": "lamina-08",
   "lamina": 8,
   "secao": "Situações da OPP",
   "categorias": [
    "erros",
    "regras"
   ],
   "texto": "Observações sobre as situações da OPP\nGestor Financeiro OPP (GF) Ordenador de Despesas OPP (OD)\nSituações possíveis em relação à OPP: Se a OPP estiver na situação \"Incluída\", será possível autorizar, rejeitar ou excluir; Se a OPP estiver na situação \"Autorizada GF\", será possível ser autorizada ou rejeitada pelo OD TGOV; Se a OPP estiver na situação \"Autorizada OD TGOV\", deverá ser autorizada ou recusada pelo gerenciador financeiro do próprio banco; Se a OPP estiver na situação \"Autorizada OD Banco\", aguarde retorno do Banco. Caso a OPP não tenha alterado sua situação até o dia útil seguinte, abra um chamado na Central de Atendimento do Transferegov.br; Se a OPP estiver na situação \"Agendamento Autorizado\", se necessário cancelar, execute o cancelamento do agendamento pelo Transferegov.br; Qualquer situação diferente das acima citadas, são situações finais da OPP, ou seja, não é possível executar mais nenhuma ação sobre a mesma.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_08.png",
   "telas": []
  },
  {
   "id": "lamina-09",
   "lamina": 9,
   "secao": "Passo a passo e prazo das 20h",
   "categorias": [
    "erros",
    "regras"
   ],
   "texto": "PASSO A PASSO\nLogin no sistema\nINCLUIR OPP\nAutorização – Gestor Financeiro OPP\nAutorização – Ordenador de Despesas OPP\nApós a conclusão do 4º passo no Transferegov.br, o Ordenador de Despesas - OPP deve autorizar a movimentação também na instituição bancária (internet banking ou app), até às 20h do mesmo dia. Caso a OPP não seja autorizada até esse horário, o sistema do banco devolverá a OPP, que ficará na situação \"Recusada Banco// Motivo: expirada por tempo\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_09.png",
   "telas": [
    {
     "tipo": "erros",
     "passo": 1,
     "titulo": "Identificar a Recusa no Banco",
     "link": "opp_emissao.html?tipo=erros&passo=1"
    }
   ]
  },
  {
   "id": "lamina-10",
   "lamina": 10,
   "secao": "Login",
   "categorias": [
    "acesso"
   ],
   "texto": "Acesse o portal Transferegov.br [https://www.gov.br/transferegov/pt-br] e clique na caixa \"Transferegov.br\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_10.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 1,
     "titulo": "Portal Transferegov",
     "link": "opp_emissao.html?tipo=login&passo=1"
    }
   ]
  },
  {
   "id": "lamina-11",
   "lamina": 11,
   "secao": "Login",
   "categorias": [
    "acesso"
   ],
   "texto": "Clique no módulo GESTÃO DE PARCERIAS.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_11.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 2,
     "titulo": "Módulo Gestão de Parcerias",
     "link": "opp_emissao.html?tipo=login&passo=2"
    }
   ]
  },
  {
   "id": "lamina-12",
   "lamina": 12,
   "secao": "Login",
   "categorias": [
    "acesso"
   ],
   "texto": "Clique em \"Entrar com gov.br\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_12.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 3,
     "titulo": "Autenticação Gov.br Ouro",
     "link": "opp_emissao.html?tipo=login&passo=3"
    }
   ]
  },
  {
   "id": "lamina-13",
   "lamina": 13,
   "secao": "Login",
   "categorias": [
    "acesso"
   ],
   "texto": "Informe seu CPF e clique em \"Continuar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_13.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 4,
     "titulo": "Informar o CPF",
     "link": "opp_emissao.html?tipo=login&passo=4"
    }
   ]
  },
  {
   "id": "lamina-14",
   "lamina": 14,
   "secao": "Login",
   "categorias": [
    "acesso"
   ],
   "texto": "Informe a Senha e clique em \"Entrar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_14.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 5,
     "titulo": "Informar a senha",
     "link": "opp_emissao.html?tipo=login&passo=5"
    }
   ]
  },
  {
   "id": "lamina-15",
   "lamina": 15,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "INCLUSÃO DE ORDEM DE PAGAMENTO DA PARCERIA - OPP\nPara realizar as ações a seguir, o usuário deve ter conta Gov.br nível OURO",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_15.png",
   "telas": []
  },
  {
   "id": "lamina-16",
   "lamina": 16,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Clique nas três barras no canto superior esquerdo. (2) Clique em \"Gestão Financeira\". (3) Clique em \"OPP\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_16.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 6,
     "titulo": "Abrir o menu",
     "link": "opp_emissao.html?tipo=login&passo=6"
    },
    {
     "tipo": "login",
     "passo": 7,
     "titulo": "Gestão Financeira",
     "link": "opp_emissao.html?tipo=login&passo=7"
    },
    {
     "tipo": "login",
     "passo": 8,
     "titulo": "Menu OPP",
     "link": "opp_emissao.html?tipo=login&passo=8"
    }
   ]
  },
  {
   "id": "lamina-17",
   "lamina": 17,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Informe o código da parceria. (2) Clique em \"Pesquisar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_17.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 9,
     "titulo": "Pesquisar Parceria",
     "link": "opp_emissao.html?tipo=login&passo=9"
    }
   ]
  },
  {
   "id": "lamina-18",
   "lamina": 18,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "No resultado da pesquisa, clique no ícone da coluna \"Ações\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_18.png",
   "telas": [
    {
     "tipo": "login",
     "passo": 10,
     "titulo": "Abrir a Parceria",
     "link": "opp_emissao.html?tipo=login&passo=10"
    }
   ]
  },
  {
   "id": "lamina-19",
   "lamina": 19,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "No canto direito superior, clique em \"Incluir.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_19.png",
   "telas": [
    {
     "tipo": "pix",
     "passo": 1,
     "titulo": "Iniciar Pagamento",
     "link": "opp_emissao.html?tipo=pix&passo=1"
    }
   ]
  },
  {
   "id": "lamina-20",
   "lamina": 20,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "Selecione o tipo de OPP. Para este exemplo, será utilizado \"Pix Agência e Conta\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_20.png",
   "telas": [
    {
     "tipo": "pix",
     "passo": 2,
     "titulo": "Escolher Modalidade",
     "link": "opp_emissao.html?tipo=pix&passo=2"
    }
   ]
  },
  {
   "id": "lamina-21",
   "lamina": 21,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Preencha com os dados solicitados. (2) clique em \"Próximo\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_21.png",
   "telas": [
    {
     "tipo": "pix",
     "passo": 3,
     "titulo": "Dados do Favorecido",
     "link": "opp_emissao.html?tipo=pix&passo=3"
    }
   ]
  },
  {
   "id": "lamina-22",
   "lamina": 22,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Revise atentamente os dados do favorecido. (2) Preencha o valor. (3) Caso julgue necessário, envie mensagem ao favorecido. (4) Faça descrição da operação, correlacionando ao item de despesa/meta da parceria.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_22.png",
   "telas": [
    {
     "tipo": "pix",
     "passo": 4,
     "titulo": "Valor e Meta da Parceria",
     "link": "opp_emissao.html?tipo=pix&passo=4"
    }
   ]
  },
  {
   "id": "lamina-23",
   "lamina": 23,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Anexe documentação referente à operação, tal como Nota Fiscal, Contrato etc. (2) Clique em \"Salvar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_23.png",
   "telas": [
    {
     "tipo": "pix",
     "passo": 5,
     "titulo": "Anexar Documento e Salvar",
     "link": "opp_emissao.html?tipo=pix&passo=5"
    }
   ]
  },
  {
   "id": "lamina-24",
   "lamina": 24,
   "secao": "Inclusão da OPP",
   "categorias": [
    "criar",
    "regras"
   ],
   "texto": "Caso os dados sejam preenchidos corretamente, o sistema acusará sucesso da INCLUSÃO. Atenção: após a inclusão, a OPP deve ser autorizada pelo Gestor Financeiro - OPP e pelo Ordenador de Despesas - OPP no Transferegov.br e, por fim, pelo Ordenador de Despesas - OPP no sistema bancário.\nAtenção: caso a chave PIX seja alterada pelo favorecido antes da última autorização pelo Ordenador de Despesas - OPP no banco, essa Ordem de Pagamento da Parceria será rejeitada e precisará ser refeita.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_24.png",
   "telas": [
    {
     "tipo": "pix",
     "passo": 6,
     "titulo": "Inclusão concluída",
     "link": "opp_emissao.html?tipo=pix&passo=6"
    }
   ]
  },
  {
   "id": "lamina-25",
   "lamina": 25,
   "secao": "Exclusão da OPP",
   "categorias": [
    "criar",
    "erros"
   ],
   "texto": "Enquanto a operação esteja em situação somente INCLUÍDA (antes da autorização do Gestor Financeiro - OPP), ainda pode ser excluída.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_25.png",
   "telas": [
    {
     "tipo": "erros",
     "passo": 3,
     "titulo": "Excluir a Ordem",
     "link": "opp_emissao.html?tipo=erros&passo=3"
    }
   ]
  },
  {
   "id": "lamina-27",
   "lamina": 27,
   "secao": "Inclusão por boleto (código de barras)",
   "categorias": [
    "criar"
   ],
   "texto": "Agora, um exemplo de OPP do tipo \"Boleto Bancário\". Ao incluir nova OPP, selecione o tipo \"Código de Barras\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_27.png",
   "telas": [
    {
     "tipo": "boleto",
     "passo": 1,
     "titulo": "Selecionar Modalidade",
     "link": "opp_emissao.html?tipo=boleto&passo=1"
    }
   ]
  },
  {
   "id": "lamina-28",
   "lamina": 28,
   "secao": "Inclusão por boleto (código de barras)",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Informe o código de barras. (2) Clique em \"Próximo\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_28.png",
   "telas": [
    {
     "tipo": "boleto",
     "passo": 2,
     "titulo": "Informar Código de Barras",
     "link": "opp_emissao.html?tipo=boleto&passo=2"
    }
   ]
  },
  {
   "id": "lamina-29",
   "lamina": 29,
   "secao": "Inclusão por boleto (código de barras)",
   "categorias": [
    "criar"
   ],
   "texto": "Confira se os dados estão corretos.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_29.png",
   "telas": [
    {
     "tipo": "boleto",
     "passo": 3,
     "titulo": "Conferir Cedente e Vencimento",
     "link": "opp_emissao.html?tipo=boleto&passo=3"
    }
   ]
  },
  {
   "id": "lamina-30",
   "lamina": 30,
   "secao": "Inclusão por boleto (código de barras)",
   "categorias": [
    "criar",
    "regras"
   ],
   "texto": "Observe que o pagamento de boleto após a data de vencimento pode acarretar acréscimo ao valor original. Nessa situação, marque \"Sim\". Caso marque \"Não\", e a OPP seja concluída em atraso, a instituição bancária pode rejeitar a movimentação.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_30.png",
   "telas": [
    {
     "tipo": "boleto",
     "passo": 4,
     "titulo": "Regra de Vencimento e Juros",
     "link": "opp_emissao.html?tipo=boleto&passo=4"
    }
   ]
  },
  {
   "id": "lamina-31",
   "lamina": 31,
   "secao": "Inclusão por boleto (código de barras)",
   "categorias": [
    "criar"
   ],
   "texto": "(1) Faça descrição da operação, correlacionando ao item de despesa/meta da parceria. (2) Anexe documentação referente à operação, tal como Nota Fiscal, Contrato etc. (3) Clique em \"Salvar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_31.png",
   "telas": [
    {
     "tipo": "boleto",
     "passo": 5,
     "titulo": "Anexo e Gravação",
     "link": "opp_emissao.html?tipo=boleto&passo=5"
    }
   ]
  },
  {
   "id": "lamina-32",
   "lamina": 32,
   "secao": "Exclusão da OPP",
   "categorias": [
    "criar",
    "erros"
   ],
   "texto": "Enquanto a operação está em situação somente INCLUÍDA (antes da autorização do Gestor Financeiro - OPP), ainda pode ser excluída.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_32.png",
   "telas": []
  },
  {
   "id": "lamina-33",
   "lamina": 33,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar"
   ],
   "texto": "AUTORIZAÇÃO GESTOR FINANCEIRO - OPP\nPara realizar as ações a seguir, o usuário deve ter conta Gov.br nível OURO. Perfil necessário: Gestor Recebedor – GF - Gestor Financeiro – OPP",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_33.png",
   "telas": []
  },
  {
   "id": "lamina-34",
   "lamina": 34,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar"
   ],
   "texto": "(1) Clique nas três barras no canto superior esquerdo. (2) Clique em \"Gestão Financeira\". (3) Clique em \"Autorizar OPP GF\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_34.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 1,
     "titulo": "GF: Abrir o menu",
     "link": "opp_emissao.html?tipo=autorizar&passo=1"
    },
    {
     "tipo": "autorizar",
     "passo": 2,
     "titulo": "GF: Gestão Financeira",
     "link": "opp_emissao.html?tipo=autorizar&passo=2"
    },
    {
     "tipo": "autorizar",
     "passo": 3,
     "titulo": "GF: Autorizar OPP GF",
     "link": "opp_emissao.html?tipo=autorizar&passo=3"
    }
   ]
  },
  {
   "id": "lamina-35",
   "lamina": 35,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar"
   ],
   "texto": "(1) Informe o código da parceria. (2) Clique em \"Pesquisar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_35.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 4,
     "titulo": "GF: Pesquisar Parceria",
     "link": "opp_emissao.html?tipo=autorizar&passo=4"
    }
   ]
  },
  {
   "id": "lamina-36",
   "lamina": 36,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar"
   ],
   "texto": "No resultado da pesquisa, clique no ícone da coluna \"Ações\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_36.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 5,
     "titulo": "GF: Abrir a Parceria",
     "link": "opp_emissao.html?tipo=autorizar&passo=5"
    }
   ]
  },
  {
   "id": "lamina-37",
   "lamina": 37,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar"
   ],
   "texto": "(1) Marque a OPP que será autorizada na caixa de seleção. Pode ser autorizada mais de uma OPP por vez. (2) Clique em \"Avançar\".",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_37.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 6,
     "titulo": "GF: Selecionar a OPP",
     "link": "opp_emissao.html?tipo=autorizar&passo=6"
    }
   ]
  },
  {
   "id": "lamina-38",
   "lamina": 38,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar",
    "erros"
   ],
   "texto": "(1) Confira se os dados da operação estão corretos. (2) Sendo necessário, justifique a operação. (3) Autorize/Rejeite a OPP. Obs.: caso a OPP seja rejeitada, nova operação deverá ser incluída para que se prossiga com o pagamento.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_38.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 7,
     "titulo": "GF: Autorizar a OPP",
     "link": "opp_emissao.html?tipo=autorizar&passo=7"
    }
   ]
  },
  {
   "id": "lamina-39",
   "lamina": 39,
   "secao": "Autorização do Gestor Financeiro",
   "categorias": [
    "autorizar"
   ],
   "texto": "Concluída a autorização, o sistema acusará sucesso da autorização do Gestor Financeiro- OPP. Necessária, ainda, a autorização do Ordenador de Despesas-OPP.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_39.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 8,
     "titulo": "GF: Autorização registrada",
     "link": "opp_emissao.html?tipo=autorizar&passo=8"
    }
   ]
  },
  {
   "id": "lamina-40",
   "lamina": 40,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar",
    "regras"
   ],
   "texto": "AUTORIZAÇÃO ORDENADOR DE DESPESAS- OPP Atenção: o Ordenador de Despesas OPP deve ser Representante Legal da conta e ter plenos poderes de movimentação junto à instituição bancária e deve, também, ser vinculado a esta conta bancária em específico pelo Cadastrador - Recebedor no Transferegov.br antes de autorizar a OPP. Consulte o tutorial no link https://www.gov.br/transferegov/pt-br/manuais/transferegov/gestao-de-parcerias/ordenador-de-despesas_modulo-gestao-de-parcerias.pdf/@@display-file/file. Observação: Ordenador de Despesas e Gestor Financeiro não podem ser o mesmo usuário.\nPara realizar as ações a seguir, o usuário deve ter conta Gov.br nível OURO (perfil necessário: Gestor Recebedor -GF-Ordenador de Despesas- OPP)",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_40.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 9,
     "titulo": "OD: Regras do perfil",
     "link": "opp_emissao.html?tipo=autorizar&passo=9"
    }
   ]
  },
  {
   "id": "lamina-41",
   "lamina": 41,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar"
   ],
   "texto": "(1)Clique nas três barras no canto superior esquerdo; (2)Clique em ‘Gestão Financeira’; (3)Clique em ‘Autorizar OPP OD’",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_41.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 10,
     "titulo": "OD: Abrir o menu",
     "link": "opp_emissao.html?tipo=autorizar&passo=10"
    },
    {
     "tipo": "autorizar",
     "passo": 11,
     "titulo": "OD: Gestão Financeira",
     "link": "opp_emissao.html?tipo=autorizar&passo=11"
    },
    {
     "tipo": "autorizar",
     "passo": 12,
     "titulo": "OD: Autorizar OPP OD",
     "link": "opp_emissao.html?tipo=autorizar&passo=12"
    }
   ]
  },
  {
   "id": "lamina-42",
   "lamina": 42,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar"
   ],
   "texto": "(1)Informe o código da parceria e (2)Clique em ‘Pesquisar’",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_42.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 13,
     "titulo": "OD: Pesquisar Parceria",
     "link": "opp_emissao.html?tipo=autorizar&passo=13"
    }
   ]
  },
  {
   "id": "lamina-43",
   "lamina": 43,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar"
   ],
   "texto": "No resultado da pesquisa, clique no ícone da coluna ‘Ações’.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_43.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 14,
     "titulo": "OD: Abrir a Parceria",
     "link": "opp_emissao.html?tipo=autorizar&passo=14"
    }
   ]
  },
  {
   "id": "lamina-44",
   "lamina": 44,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar"
   ],
   "texto": "Marque na (1)caixa de seleção a OPP que será autorizada. Pode ser autorizada mais de uma OPP por vez. Depois, clique em (2) ‘Avançar’.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_44.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 15,
     "titulo": "OD: Selecionar a OPP",
     "link": "opp_emissao.html?tipo=autorizar&passo=15"
    }
   ]
  },
  {
   "id": "lamina-45",
   "lamina": 45,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar",
    "erros"
   ],
   "texto": "(1)Confira se os dados da operação estão corretos. (2) Sendo necessário, justifique a operação. (3) Autorize/Rejeite a OPP. Obs.: caso a OPP seja rejeitada, nova operação deverá ser incluída para que se prossiga com o pagamento.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_45.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 16,
     "titulo": "OD: Autorizar a OPP",
     "link": "opp_emissao.html?tipo=autorizar&passo=16"
    }
   ]
  },
  {
   "id": "lamina-46",
   "lamina": 46,
   "secao": "Autorização do Ordenador de Despesas",
   "categorias": [
    "autorizar"
   ],
   "texto": "Se todas as informações estiverem corretas, o sistema acusará sucesso da operação. Atente-se, porém, que para concluir a movimentação, o Ordenador de Despesas OPP deve finaliza-la na instituição bancária (internet banking ou app) até às 20h do mesmo dia.\nO envido da OPP (seja unitária, seja mais de uma) gera um código de lote para futuras consultas.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_46.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 17,
     "titulo": "OD: Obter Código do Lote",
     "link": "opp_emissao.html?tipo=autorizar&passo=17"
    }
   ]
  },
  {
   "id": "lamina-47",
   "lamina": 47,
   "secao": "Autorização no banco até as 20h",
   "categorias": [
    "autorizar",
    "erros",
    "regras"
   ],
   "texto": "ATENÇÃO Aqui se encerram os passos no Transfergov.br. Porém, o Ordenador de Despesas – OPP deve concluir a operação no sistema bancário (internet banking ou app) no mesmo dia da autorização no Transferegov.br até às 20h. Caso a OPP não seja autorizada em tempo hábil, será rejeita e terá de ser refeita – desde a inclusão até a autorização pelo Ordenador.",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_47.png",
   "telas": [
    {
     "tipo": "autorizar",
     "passo": 18,
     "titulo": "Autorizar no banco até as 20h",
     "link": "opp_emissao.html?tipo=autorizar&passo=18"
    },
    {
     "tipo": "erros",
     "passo": 2,
     "titulo": "Refazer a OPP",
     "link": "opp_emissao.html?tipo=erros&passo=2"
    }
   ]
  },
  {
   "id": "lamina-48",
   "lamina": 48,
   "secao": "Dúvidas e atendimento",
   "categorias": [
    "regras"
   ],
   "texto": "DÚVIDAS\nAntes de enviar seu questionamento, verifique se sua dúvida não pode ser sanada com as orientações aqui disponibilizadas. Caso as informações não solucionem seu questionamento, a equipe de atendimentos do Transferegov.br disponibiliza opções para o registro da sua manifestação:\n0800 – 978 – 9008 (segunda a sexta – das 8h às 18h – horário de Brasília)\nhttps://portaldeservicos.gestao.gov.br/",
   "imagem": "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_48.png",
   "telas": []
  }
 ],
 "trilhas": {
  "login": {
   "titulo": "Primeiro Acesso: Login Gov.br e Localizar Parceria",
   "passos": [
    "Portal Transferegov",
    "Módulo Gestão de Parcerias",
    "Autenticação Gov.br Ouro",
    "Informar o CPF",
    "Informar a senha",
    "Abrir o menu",
    "Gestão Financeira",
    "Menu OPP",
    "Pesquisar Parceria",
    "Abrir a Parceria"
   ]
  },
  "pix": {
   "titulo": "Criar Ordem de Pagamento (Pix Agência e Conta)",
   "passos": [
    "Iniciar Pagamento",
    "Escolher Modalidade",
    "Dados do Favorecido",
    "Valor e Meta da Parceria",
    "Anexar Documento e Salvar",
    "Inclusão concluída"
   ]
  },
  "boleto": {
   "titulo": "Criar Ordem de Pagamento (Boleto / Código de Barras)",
   "passos": [
    "Selecionar Modalidade",
    "Informar Código de Barras",
    "Conferir Cedente e Vencimento",
    "Regra de Vencimento e Juros",
    "Anexo e Gravação"
   ]
  },
  "autorizar": {
   "titulo": "Autorizar Pagamento: Gestor Financeiro e Ordenador de Despesas",
   "passos": [
    "GF: Abrir o menu",
    "GF: Gestão Financeira",
    "GF: Autorizar OPP GF",
    "GF: Pesquisar Parceria",
    "GF: Abrir a Parceria",
    "GF: Selecionar a OPP",
    "GF: Autorizar a OPP",
    "GF: Autorização registrada",
    "OD: Regras do perfil",
    "OD: Abrir o menu",
    "OD: Gestão Financeira",
    "OD: Autorizar OPP OD",
    "OD: Pesquisar Parceria",
    "OD: Abrir a Parceria",
    "OD: Selecionar a OPP",
    "OD: Autorizar a OPP",
    "OD: Obter Código do Lote",
    "Autorizar no banco até as 20h"
   ]
  },
  "erros": {
   "titulo": "Tratamento de Erros: Ordem Recusada por Tempo & Exclusão",
   "passos": [
    "Identificar a Recusa no Banco",
    "Refazer a OPP",
    "Excluir a Ordem"
   ]
  }
 },
 "prerequisitos": {
  "acesso": [
   "lamina-02"
  ],
  "criar": [
   "lamina-15",
   "lamina-05",
   "lamina-06"
  ],
  "autorizar": [
   "lamina-33",
   "lamina-40",
   "lamina-06"
  ],
  "erros": [
   "lamina-08"
  ],
  "regras": [
   "lamina-02"
  ]
 },
 "atendimento": {
  "trecho": "lamina-48",
  "telefone": "0800 978 9008",
  "horario": "segunda a sexta, das 8h às 18h (horário de Brasília)",
  "portal": "https://portaldeservicos.gestao.gov.br/"
 }
};
