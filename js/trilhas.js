/**
 * ==========================================================================
 * PORTAL OPP (DTPAR / TRANSFEREGOV.BR) - DADOS DAS TRILHAS DO SIMULADOR
 *
 * Cada passo usa uma lâmina oficial (imagem 2000x1125 px). As áreas são
 * dadas em % da lâmina (top, left, width, height):
 *   observar  - área de conferência mostrada primeiro (opcional);
 *   agir      - área clicável sobre o botão da lâmina, que avança o passo;
 *   continuar - avanço por botão fora da imagem, quando a lâmina não tem
 *               botão a clicar.
 * O texto "Passo N de M" é calculado pelo motor (js/app.js).
 * Conferência automática: node --test (na raiz do projeto)
 * ==========================================================================
 */

window.TRILHAS_OPP = {
  login: {
    titulo: "Primeiro Acesso: Login Gov.br e Localizar Parceria",
    proxima: "pix",
    passos: [
      {
        titulo: "Portal Transferegov",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_10.png",
        alt: "Página do Transferegov.br no portal gov.br, com a fileira de cards de acesso. O card \"Transferegov.br\" é o primeiro à esquerda.",
        agir: {
          texto: "No portal Transferegov.br, clique no card <strong>\"Transferegov.br\"</strong> para entrar no ambiente operacional.",
          area: { top: 56.9, left: 8.8, width: 13.8, height: 35.6, dica: "Clique no card: Transferegov.br" }
        }
      },
      {
        titulo: "Módulo Gestão de Parcerias",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_11.png",
        alt: "Tela \"Bem-vindo ao Transferegov.br\" com os módulos do sistema. O módulo \"Gestão de Parcerias\" fica na primeira linha, ao centro.",
        agir: {
          texto: "Selecione o módulo <strong>\"GESTÃO DE PARCERIAS\"</strong> para acessar os convênios e transferências.",
          area: { top: 35.9, left: 34.6, width: 26.8, height: 19.6, dica: "Clique: Gestão de Parcerias" }
        }
      },
      {
        titulo: "Autenticação Gov.br Ouro",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_12.png",
        alt: "Tela inicial do módulo Gestão de Parcerias. O botão azul \"Entrar com gov.br\" fica no canto superior direito.",
        agir: {
          texto: "Clique no botão azul <strong>\"Entrar com gov.br\"</strong> (necessário possuir nível OURO).",
          area: { top: 27.7, left: 77.8, width: 16.2, height: 12.1, dica: "Clique: Entrar com gov.br" }
        }
      },
      {
        titulo: "Informar o CPF",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_13.png",
        alt: "Tela de identificação do gov.br. À direita, o campo \"CPF\" e, abaixo dele, o botão azul \"Continuar\".",
        observar: {
          texto: "<strong>1. Observe:</strong> no campo <strong>CPF</strong>, a pessoa informa o próprio CPF.",
          area: { top: 35.4, left: 64.5, width: 21.1, height: 7.3, dica: "Campo CPF" }
        },
        agir: {
          texto: "<strong>2. Avançar:</strong> clique no botão azul <strong>\"Continuar\"</strong>.",
          area: { top: 44.4, left: 76.6, width: 8.8, height: 5, dica: "Clique em: Continuar" }
        }
      },
      {
        titulo: "Informar a senha",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_14.png",
        alt: "Tela \"Digite sua senha\" do gov.br, com o campo \"Senha\" e os botões \"Cancelar\" e \"Entrar\".",
        observar: {
          texto: "<strong>1. Observe:</strong> no campo <strong>Senha</strong>, a pessoa digita a senha da conta gov.br.",
          area: { top: 47.8, left: 63.3, width: 28, height: 6.4, dica: "Campo Senha" }
        },
        agir: {
          texto: "<strong>2. Entrar:</strong> clique no botão azul <strong>\"Entrar\"</strong>.",
          area: { top: 62.9, left: 77.8, width: 12.1, height: 6.9, dica: "Clique em: Entrar" }
        }
      },
      {
        titulo: "Abrir o menu",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_16.png",
        alt: "Três recortes do menu do Transferegov. No primeiro, à esquerda, o ícone de três barras fica ao lado do nome \"Transferegov.br\".",
        agir: {
          texto: "No canto superior esquerdo, clique no ícone de <strong>três barras (☰)</strong> para abrir o menu.",
          area: { top: 39.8, left: 10.2, width: 4.4, height: 7.1, dica: "Clique: ☰ Menu" }
        }
      },
      {
        titulo: "Gestão Financeira",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_16.png",
        alt: "Menu aberto do Transferegov. No recorte do meio, a opção \"Gestão Financeira\" fica no fim da lista.",
        agir: {
          texto: "No menu, clique em <strong>\"Gestão Financeira\"</strong>.",
          area: { top: 65.4, left: 35.2, width: 23.6, height: 8.2, dica: "Clique: Gestão Financeira" }
        }
      },
      {
        titulo: "Menu OPP",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_16.png",
        alt: "Submenu \"Gestão Financeira\". No recorte da direita, a opção \"OPP\" é a última da lista.",
        agir: {
          texto: "Na lista de Gestão Financeira, clique em <strong>\"OPP\"</strong>.",
          area: { top: 58.7, left: 63.6, width: 23, height: 8.5, dica: "Clique: OPP" }
        }
      },
      {
        titulo: "Pesquisar Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_17.png",
        alt: "Tela \"Lista de Parcerias\" com o campo \"Código da Parceria\" no alto, à esquerda, e o botão azul \"Pesquisar\" no canto inferior direito.",
        observar: {
          texto: "<strong>1. Código da Parceria:</strong> Digite o número do convênio ou contrato de repasse no campo de pesquisa.",
          area: { top: 31.3, left: 0.8, width: 30.2, height: 6.8, dica: "Campo Código da Parceria" }
        },
        agir: {
          texto: "<strong>2. Buscar:</strong> Clique no botão azul <strong>\"Pesquisar\"</strong> para abrir a parceria.",
          area: { top: 77.2, left: 87.4, width: 7.4, height: 8.5, dica: "Clique: Pesquisar" }
        }
      },
      {
        titulo: "Abrir a Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_18.png",
        alt: "Resultado da pesquisa de parcerias. O ícone de olho fica na coluna \"Ações\", no canto direito.",
        agir: {
          texto: "No resultado da pesquisa, clique no ícone de <strong>olho</strong> na coluna <strong>\"Ações\"</strong>.",
          area: { top: 49.4, left: 91.2, width: 3, height: 7.5, dica: "Clique: ícone de olho" }
        }
      }
    ]
  },
  pix: {
    titulo: "Criar Ordem de Pagamento (Pix Agência e Conta)",
    passos: [
      {
        titulo: "Iniciar Pagamento",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_19.png",
        alt: "Tela \"Ordem de Pagamento da Parceria - OPP\". O botão azul \"Incluir\" fica no canto direito.",
        agir: {
          texto: "Na lista de ordens da parceria, clique no botão azul <strong>\"Incluir\"</strong> no canto direito superior.",
          area: { top: 45.2, left: 87.2, width: 5.8, height: 7.5, dica: "Clique em: Incluir" }
        }
      },
      {
        titulo: "Escolher Modalidade",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_20.png",
        alt: "Etapa 1, \"Escolha o tipo de OPP\". Os botões de Pix aparecem em linha; \"Pix Agência e Conta\" é o terceiro.",
        agir: {
          texto: "Selecione a modalidade de pagamento: clique no botão <strong>\"Pix Agência e Conta\"</strong>.",
          area: { top: 65.1, left: 49.8, width: 15.6, height: 9.2, dica: "Clique: Pix Agência e Conta" }
        }
      },
      {
        titulo: "Dados do Favorecido",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_21.png",
        alt: "Etapa 2, \"Preencha os dados da OPP\", com os campos Banco, Agência, Conta, Tipo de Conta, Documento e Nome do Titular. O botão \"Próximo\" fica no canto inferior direito.",
        observar: {
          texto: "<strong>1. Observe os dados bancários:</strong> Verifique se o Banco, Agência, Conta e CPF/CNPJ do credor estão corretos.",
          area: { top: 51.6, left: 22.2, width: 56, height: 35.9, dica: "Campos preenchidos do Favorecido" }
        },
        agir: {
          texto: "<strong>2. Tudo conferido?</strong> Clique no botão azul <strong>\"Próximo\"</strong> para continuar.",
          area: { top: 87.4, left: 71.5, width: 6.2, height: 4.5, dica: "Clique em: Próximo" }
        }
      },
      {
        titulo: "Valor e Meta da Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_22.png",
        alt: "Etapa 3, \"Validar dados e concluir\", com os dados do favorecido e os campos Valor, Mensagem Pix e Descrição da Operação. A tela continua na lâmina seguinte.",
        observar: {
          texto: "<strong>1. Dados Financeiros:</strong> Confira o Valor em Reais (R$) e a descrição correlacionada à Meta da Parceria.",
          area: { top: 49.4, left: 21.6, width: 70.9, height: 40.4, dica: "Favorecido, Valor e Descrição" }
        },
        continuar: { texto: "<strong>2. Continue:</strong> esta tela segue na próxima, onde fica o anexo da Nota Fiscal. Clique em <strong>\"Continuar\"</strong>." }
      },
      {
        titulo: "Anexar Documento e Salvar",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_23.png",
        alt: "Continuação da etapa 3: área \"Anexos\" com os campos de arquivo e descrição. O botão azul \"Salvar\" fica no canto inferior direito.",
        observar: {
          texto: "<strong>1. Comprovação Obrigatória:</strong> Veja a área onde o arquivo da Nota Fiscal Eletrônica foi anexado.",
          area: { top: 34.1, left: 8.2, width: 79, height: 20.6, dica: "Área de Anexo do Documento Hábil" }
        },
        agir: {
          texto: "<strong>2. Gravar:</strong> Clique no botão azul <strong>\"Salvar\"</strong> para registrar a ordem de pagamento.",
          area: { top: 70, left: 79, width: 8.2, height: 11, dica: "Clique em: Salvar" }
        }
      },
      {
        titulo: "Inclusão concluída",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_24.png",
        alt: "Mensagem verde de sucesso da inclusão da OPP, com o aviso sobre alteração da chave Pix.",
        observar: {
          texto: "<strong>1. Sucesso:</strong> o sistema confirma a inclusão da OPP.",
          area: { top: 25.8, left: 1.5, width: 93, height: 6.8, dica: "Mensagem de sucesso" }
        },
        continuar: { texto: "<strong>2. Próxima etapa:</strong> a OPP agora precisa ser autorizada pelo <strong>Gestor Financeiro</strong> e pelo <strong>Ordenador de Despesas</strong> no Transferegov.br e, por fim, pelo Ordenador no banco. Atenção: se o favorecido alterar a chave Pix antes da última autorização do Ordenador no banco, a OPP será rejeitada e precisará ser refeita. Clique em <strong>\"Continuar\"</strong> para concluir." }
      },
      {
        titulo: "Seleção pelo Gestor Financeiro",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_37.png",
        observar: {
          texto: "<strong>1. Localizar Ordem:</strong> Como Gestor Financeiro (GF), localize a ordem com status <em>\"Incluída\"</em> na listagem.",
          area: { top: 28, left: 2, width: 85, height: 7, dica: "Ordem listada com status [Incluída]" }
        },
        agir: {
          texto: "<strong>2. Selecionar:</strong> Marque a caixa de seleção e clique em <strong>\"✔ Avançar\"</strong>.",
          area: { top: 77.5, left: 86.8, width: 7, height: 4.8, dica: "Clique: ✔ Avançar (GF)" }
        }
      },
      {
        titulo: "Obter Código do Lote para o Banco",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_46.png",
        observar: {
          texto: "<strong>1. Código do Lote Gerado:</strong> O Transferegov gerou o Lote <strong>202500000539_4</strong>. Guarde esse número para o banco.",
          area: { top: 52, left: 34, width: 32, height: 8, dica: "Código do Lote: 202500000539_4" }
        },
        agir: {
          texto: "<strong>2. Concluir:</strong> Copie o código abaixo e clique em <strong>\"✕ Fechar\"</strong> para finalizar no sistema.",
          area: { top: 61.5, left: 60.5, width: 5.8, height: 3.5, dica: "Clique: ✕ Fechar" }
        },
        codigoLote: "202500000539_4"
      }
    ]
  },
  boleto: {
    titulo: "Criar Ordem de Pagamento (Boleto / Código de Barras)",
    passos: [
      {
        titulo: "Selecionar Modalidade",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_27.png",
        agir: {
          texto: "Na tela de escolha de tipo, clique no botão <strong>\"Código de Barras\"</strong>.",
          area: { top: 81.2, left: 21.2, width: 12.8, height: 7.8, dica: "Clique: Código de Barras" }
        }
      },
      {
        titulo: "Informar Código de Barras",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_28.png",
        observar: {
          texto: "<strong>1. Linha Digitável:</strong> O operador insere os 47 dígitos numéricos do boleto bancário.",
          area: { top: 63, left: 14.5, width: 34, height: 9, dica: "Linha digitável preenchida" }
        },
        agir: {
          texto: "<strong>2. Validar:</strong> Clique no botão azul <strong>\"Próximo\"</strong> para buscar os dados bancários.",
          area: { top: 73.2, left: 73.8, width: 7.4, height: 4.8, dica: "Clique: Próximo" }
        }
      },
      {
        titulo: "Conferir Cedente e Vencimento",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_29.png",
        observar: {
          texto: "<strong>1. Dados do Banco:</strong> Confira o Favorecido, a data de Vencimento e o Valor automático do boleto.",
          area: { top: 46, left: 14, width: 68, height: 24, dica: "Conferência de Cedente e Valor" }
        },
        agir: {
          texto: "<strong>2. Confirmar:</strong> Se as informações estiverem corretas, clique em <strong>\"Próximo\"</strong>.",
          area: { top: 78.5, left: 73.8, width: 7.4, height: 4.8, dica: "Clique: Próximo" }
        }
      },
      {
        titulo: "Regra de Vencimento e Juros",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_30.png",
        observar: {
          texto: "<strong>1. Regra Crítica:</strong> Caso pague em atraso, a instituição bancária pode cobrar encargos legais.",
          area: { top: 45, left: 9.5, width: 42, height: 9, dica: "Regra de pagamento com acréscimo" }
        },
        agir: {
          texto: "<strong>2. Marcar Aceite:</strong> Selecione a opção <strong>\"Sim\"</strong> para permitir liquidação com acréscimo.",
          area: { top: 50.2, left: 10.2, width: 5, height: 3.5, dica: "Marcar: Sim" }
        }
      },
      {
        titulo: "Anexo e Gravação",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_31.png",
        agir: {
          texto: "Revise o anexo da fatura/documento e clique no botão azul <strong>\"Salvar\"</strong> para registrar a ordem.",
          area: { top: 78.8, left: 73.5, width: 7.4, height: 4.8, dica: "Clique: Salvar Ordem" }
        }
      }
    ]
  },
  autorizar: {
    titulo: "Autorizar Pagamento: Gestor Financeiro e Ordenador de Despesas",
    proxima: "erros",
    passos: [
      {
        titulo: "GF: Abrir o menu",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_34.png",
        alt: "Três recortes do menu do Transferegov. No primeiro, à esquerda, o ícone de três barras.",
        agir: {
          texto: "Entre com o perfil de <strong>Gestor Financeiro</strong> (conta gov.br nível Ouro). No canto superior esquerdo, clique no ícone de <strong>três barras (☰)</strong>.",
          area: { top: 39.8, left: 10.2, width: 4.4, height: 7.1, dica: "Clique: ☰ Menu" }
        }
      },
      {
        titulo: "GF: Gestão Financeira",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_34.png",
        alt: "Menu aberto do Transferegov. No recorte do meio, a opção \"Gestão Financeira\".",
        agir: {
          texto: "No menu, clique em <strong>\"Gestão Financeira\"</strong>.",
          area: { top: 65.4, left: 35.2, width: 23.6, height: 8.2, dica: "Clique: Gestão Financeira" }
        }
      },
      {
        titulo: "GF: Autorizar OPP GF",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_34.png",
        alt: "Submenu \"Gestão Financeira\". No recorte da direita, a opção \"Autorizar OPP GF\" é a última da lista.",
        agir: {
          texto: "Na lista, clique em <strong>\"Autorizar OPP GF\"</strong>.",
          area: { top: 82.8, left: 66.8, width: 22.8, height: 6.9, dica: "Clique: Autorizar OPP GF" }
        }
      },
      {
        titulo: "GF: Pesquisar Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_35.png",
        alt: "Tela \"Lista de Parcerias\" com o campo \"Código da Parceria\" no alto, à esquerda, e o botão azul \"Pesquisar\" no canto inferior direito.",
        observar: {
          texto: "<strong>1. Código da Parceria:</strong> informe o código da parceria no campo de pesquisa.",
          area: { top: 31.3, left: 0.8, width: 30.2, height: 6.8, dica: "Campo Código da Parceria" }
        },
        agir: {
          texto: "<strong>2. Buscar:</strong> clique no botão azul <strong>\"Pesquisar\"</strong>.",
          area: { top: 77.2, left: 87.4, width: 7.4, height: 8.5, dica: "Clique: Pesquisar" }
        }
      },
      {
        titulo: "GF: Abrir a Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_36.png",
        alt: "Resultado da pesquisa de parcerias. O ícone de olho fica na coluna \"Ações\", no canto direito.",
        agir: {
          texto: "No resultado da pesquisa, clique no ícone de <strong>olho</strong> na coluna <strong>\"Ações\"</strong>.",
          area: { top: 49.4, left: 90.8, width: 3.4, height: 7.5, dica: "Clique: ícone de olho" }
        }
      },
      {
        titulo: "GF: Selecionar a OPP",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_37.png",
        alt: "Lista de OPPs da parceria. A primeira linha, selecionada, está na situação \"Incluída\". O botão \"Avançar\" fica no canto inferior direito.",
        observar: {
          texto: "<strong>1. Localizar Ordem:</strong> Como Gestor Financeiro (GF), localize a ordem com status <em>\"Incluída\"</em> na listagem.",
          area: { top: 26.7, left: 1.6, width: 86.4, height: 8.2, dica: "Ordem listada com status [Incluída]" }
        },
        agir: {
          texto: "<strong>2. Selecionar:</strong> Marque a caixa de seleção e clique em <strong>\"✔ Avançar\"</strong>. Pode ser autorizada mais de uma OPP por vez.",
          area: { top: 76.1, left: 86.8, width: 7.4, height: 7.5, dica: "Clique: ✔ Avançar (GF)" }
        }
      },
      {
        titulo: "GF: Autorizar a OPP",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_38.png",
        alt: "Tela de autorização do Gestor Financeiro, com a tabela da OPP, o campo \"Motivação\" e os botões \"Rejeitar\" e \"Autorizar\" no canto inferior direito.",
        observar: {
          texto: "<strong>1. Confira:</strong> veja se os dados da operação estão corretos. Se necessário, escreva a justificativa no campo <strong>Motivação</strong>.",
          area: { top: 35.9, left: 1, width: 93.4, height: 44.1, dica: "Dados da OPP e Motivação" }
        },
        agir: {
          texto: "<strong>2. Autorizar:</strong> clique em <strong>\"✔ Autorizar\"</strong>. Se a OPP for rejeitada, uma nova operação deverá ser incluída para seguir com o pagamento.",
          area: { top: 87.8, left: 87.6, width: 7.1, height: 4.3, dica: "Clique: ✔ Autorizar" }
        }
      },
      {
        titulo: "GF: Autorização registrada",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_39.png",
        alt: "Mensagem verde \"Autorização GF-OPP efetuada com sucesso\".",
        observar: {
          texto: "<strong>1. Sucesso:</strong> o sistema confirma a autorização do Gestor Financeiro.",
          area: { top: 41.1, left: 29, width: 49, height: 11.9, dica: "Autorização GF registrada" }
        },
        continuar: { texto: "<strong>2. Próxima etapa:</strong> falta a autorização do <strong>Ordenador de Despesas</strong>. Clique em <strong>\"Continuar\"</strong>." }
      },
      {
        titulo: "OD: Regras do perfil",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_40.png",
        alt: "Lâmina de texto \"Autorização Ordenador de Despesas - OPP\", com as regras do perfil do Ordenador.",
        continuar: { texto: "Agora entra o <strong>Ordenador de Despesas (OD)</strong>, com conta gov.br nível Ouro. O OD deve ser representante legal da conta, com plenos poderes junto ao banco, e estar vinculado a essa conta pelo Cadastrador. O mesmo usuário não pode ser Gestor Financeiro e Ordenador de Despesas. Clique em <strong>\"Continuar\"</strong>." }
      },
      {
        titulo: "OD: Abrir o menu",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_41.png",
        alt: "Três recortes do menu do Transferegov. No primeiro, à esquerda, o ícone de três barras.",
        agir: {
          texto: "Entre com o perfil de <strong>Ordenador de Despesas</strong>. No canto superior esquerdo, clique no ícone de <strong>três barras (☰)</strong>.",
          area: { top: 39.8, left: 10.2, width: 4.4, height: 7.1, dica: "Clique: ☰ Menu" }
        }
      },
      {
        titulo: "OD: Gestão Financeira",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_41.png",
        alt: "Menu aberto do Transferegov. No recorte do meio, a opção \"Gestão Financeira\".",
        agir: {
          texto: "No menu, clique em <strong>\"Gestão Financeira\"</strong>.",
          area: { top: 65.4, left: 35.2, width: 23.6, height: 8.2, dica: "Clique: Gestão Financeira" }
        }
      },
      {
        titulo: "OD: Autorizar OPP OD",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_41.png",
        alt: "Submenu \"Gestão Financeira\". No recorte da direita, a opção \"Autorizar OPP OD\" é a última da lista.",
        agir: {
          texto: "Na lista, clique em <strong>\"Autorizar OPP OD\"</strong>.",
          area: { top: 78.2, left: 66.8, width: 17.6, height: 6.8, dica: "Clique: Autorizar OPP OD" }
        }
      },
      {
        titulo: "OD: Pesquisar Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_42.png",
        alt: "Tela \"Lista de Parcerias\" com o campo \"Código da Parceria\" no alto, à esquerda, e o botão azul \"Pesquisar\" no canto inferior direito.",
        observar: {
          texto: "<strong>1. Código da Parceria:</strong> informe o código da parceria no campo de pesquisa.",
          area: { top: 31.3, left: 0.8, width: 30.2, height: 6.8, dica: "Campo Código da Parceria" }
        },
        agir: {
          texto: "<strong>2. Buscar:</strong> clique no botão azul <strong>\"Pesquisar\"</strong>.",
          area: { top: 77.2, left: 87.4, width: 7.4, height: 8.5, dica: "Clique: Pesquisar" }
        }
      },
      {
        titulo: "OD: Abrir a Parceria",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_43.png",
        alt: "Resultado da pesquisa de parcerias. O ícone de olho fica na coluna \"Ações\", no canto direito.",
        agir: {
          texto: "No resultado da pesquisa, clique no ícone de <strong>olho</strong> na coluna <strong>\"Ações\"</strong>.",
          area: { top: 49.4, left: 90.8, width: 3.4, height: 7.5, dica: "Clique: ícone de olho" }
        }
      },
      {
        titulo: "OD: Selecionar a OPP",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_44.png",
        alt: "Lista de OPPs da parceria. A primeira linha, selecionada, está na situação \"Autorizada GF\". O botão \"Avançar\" fica no canto inferior direito.",
        observar: {
          texto: "<strong>1. Localizar Ordem:</strong> localize a ordem na situação <em>\"Autorizada GF\"</em>.",
          area: { top: 28.4, left: 1.4, width: 85.1, height: 8.7, dica: "Ordem com status [Autorizada GF]" }
        },
        agir: {
          texto: "<strong>2. Selecionar:</strong> marque a caixa de seleção e clique em <strong>\"✔ Avançar\"</strong>. Pode ser autorizada mais de uma OPP por vez.",
          area: { top: 77.9, left: 86.4, width: 7.4, height: 7.5, dica: "Clique: ✔ Avançar (OD)" }
        }
      },
      {
        titulo: "OD: Autorizar a OPP",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_45.png",
        alt: "Tela de autorização do Ordenador, com a tabela da OPP, o campo \"Motivação\" e os botões \"Rejeitar\" e \"Autorizar\" no canto inferior direito.",
        observar: {
          texto: "<strong>1. Confira:</strong> veja se os dados da operação estão corretos. Se necessário, escreva a justificativa no campo <strong>Motivação</strong>.",
          area: { top: 35.9, left: 1, width: 93.4, height: 44.1, dica: "Dados da OPP e Motivação" }
        },
        agir: {
          texto: "<strong>2. Autorizar:</strong> clique em <strong>\"✔ Autorizar\"</strong>. Se a OPP for rejeitada, uma nova operação deverá ser incluída para seguir com o pagamento.",
          area: { top: 87.8, left: 87.6, width: 7.1, height: 4.3, dica: "Clique: ✔ Autorizar" }
        }
      },
      {
        titulo: "OD: Obter Código do Lote",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_46.png",
        alt: "Janela \"Autorização Registrada\" com o Código do Lote em destaque e o botão \"Fechar\" abaixo, à direita.",
        observar: {
          texto: "<strong>1. Código do Lote Gerado:</strong> O Transferegov gerou o Lote <strong>202500000539_4</strong>. Guarde esse número para o banco.",
          area: { top: 52.6, left: 34.4, width: 32.2, height: 7.8, dica: "Código do Lote: 202500000539_4" }
        },
        agir: {
          texto: "<strong>2. Concluir:</strong> Copie o código abaixo e clique em <strong>\"✕ Fechar\"</strong>.",
          area: { top: 61.5, left: 60.5, width: 5.8, height: 3.5, dica: "Clique: ✕ Fechar" }
        },
        codigoLote: "202500000539_4"
      },
      {
        titulo: "Autorizar no banco até as 20h",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_47.png",
        alt: "Lâmina amarela de atenção sobre a autorização final no banco até as 20h.",
        continuar: { texto: "Os passos no Transferegov.br terminam aqui. O <strong>Ordenador de Despesas</strong> precisa concluir a operação no <strong>banco</strong> (internet banking ou aplicativo) <strong>até as 20h</strong> do mesmo dia. Se não autorizar a tempo, a OPP será rejeitada e terá de ser refeita, desde a inclusão até a autorização pelo Ordenador. Clique em <strong>\"Continuar\"</strong> para concluir." }
      }
    ]
  },
  erros: {
    titulo: "Tratamento de Erros: Ordem Recusada por Tempo & Exclusão",
    passos: [
      {
        titulo: "Identificar a Recusa no Banco",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_09.png",
        observar: {
          texto: "<strong>1. Erro Crítico (Slide 09):</strong> Se o Ordenador não autorizar no banco até as 20h, o status vira <em>\"Recusada Banco // Motivo: expirada por tempo\"</em>.",
          area: { top: 42, left: 12, width: 76, height: 18, dica: "Aviso oficial: Expirada por tempo no Banco" }
        },
        agir: {
          texto: "<strong>2. O que fazer?</strong> O dinheiro continua seguro na conta. Clique em <strong>\"Avançar\"</strong> para ver como resolver.",
          area: { top: 74, left: 70, width: 14, height: 7, dica: "Clique: Como Resolver" }
        }
      },
      {
        titulo: "Localizar Ordem com Erro",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_37.png",
        observar: {
          texto: "<strong>1. Identificar na Lista:</strong> Uma ordem com erro de dados só pode ser excluída enquanto estiver na situação <em>\"INCLUÍDA\"</em>.",
          area: { top: 28, left: 2, width: 85, height: 7, dica: "Ordem com situação: [INCLUÍDA]" }
        },
        agir: {
          texto: "<strong>2. Acessar Detalhes:</strong> Clique no ícone de lápis da coluna \"Ações\" para abrir a ordem.",
          area: { top: 30.2, left: 89.5, width: 2, height: 3.2, dica: "Clique: Ações" }
        }
      },
      {
        titulo: "Excluir a Ordem",
        imagem: "MATERIAL DE APOIO/imagens/todas_as_telas/tela_oficial_pag_25.png",
        agir: {
          texto: "No rodapé da ordem incorreta, clique no botão <strong>\"Excluir\"</strong> para cancelar a operação e liberar a emissão de uma nova.",
          area: { top: 78.5, left: 64.5, width: 8.2, height: 4.8, dica: "Clique: Excluir" }
        }
      }
    ]
  }
};
