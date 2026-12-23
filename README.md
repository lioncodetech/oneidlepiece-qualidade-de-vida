# Provisões para One Idle Piece

Extensão para Chrome que usa o Mercador Bartolo para repor seis curas, quatro frascos e dois revives. Você escolhe os itens e define o estoque mínimo e a meta de cada um no painel dentro do jogo. A aba Altar do Moria permite encher a barra até 40.000 pontos com piratas de até 4★.

## Instalação no Chrome

1. [Baixe o ZIP da extensão](https://github.com/lioncodetech/oneidlepiece-qualidade-de-vida/releases/download/v1.2.1/oneidlepiece-qualidade-de-vida-1.2.1.zip) e extraia os arquivos em uma pasta permanente.
2. Abra `chrome://extensions` e ative o modo do desenvolvedor.
3. Clique em **Carregar sem compactação** e escolha a pasta extraída que contém `manifest.json` e `provisoes.js`. A extensão já está compilada.
4. Recarregue [o jogo](https://oneidlepiece.com/jogar). No painel **Provisões**, marque as curas, frascos e revives que quiser repor. Arraste pelo cabeçalho ou recolha pelo botão de menos.
5. Preencha **Mínimo** e **Até** em unidades inteiras. Com mínimo 100 e meta 500, a extensão espera o estoque cair abaixo de 100. Se restarem 93 unidades, ela compra 407.
6. Confira o custo e clique em **Salvar e iniciar**. Se o estoque estiver oculto, abra **Automações** no jogo para ver os valores antes de iniciar. Use **Pausar** para mudar os limites. Pausar não cancela pedidos que já foram enviados.

Para atualizar a versão carregada pela pasta do projeto, clique em **Recarregar** no cartão Provisões em `chrome://extensions` e recarregue o jogo. Se usou o ZIP, atualize os arquivos da pasta instalada antes de recarregar.

## Altar do Moria

A versão 1.2.0 adiciona uma aba independente da reposição. **O sacrifício apaga os piratas para sempre.** Trave no jogo os que deseja guardar, inclusive os raros, antes de iniciar.

1. Abra **Provisões → Altar do Moria → Abrir altar pelo Porto**. Também é possível abrir **Porto → Altar do Moria** diretamente no jogo.
2. Confira a pontuação, os filtros e a página inicial do depósito. Limpe qualquer seleção anterior. O padrão é **1★ a 4★ · até Raro**. Se quiser preservar os raros, reduza o limite para 3★ ou menos.
3. Marque a autorização e clique em **Encher até 40.000 pontos**. A autorização vale só para esta execução. Deixe a janela do altar aberta. A reposição no Mercador aguarda até você fechar a janela do jogo.
4. Na versão 1.2.1, depois de iniciar, use **−** para recolher Provisões. A pontuação e o botão **Parar** ficam acessíveis no painel compacto. Automações pode ficar recolhido. Você pode trocar de aba ou minimizar a janela do navegador ou do LionMultInstance. Mantenha o altar aberto dentro do jogo.
5. Use **Parar** ou **Parar sacrifícios** para interromper os próximos envios. Um lote já enviado pode ser concluído. Confira a barra e use **Limpar** no jogo se ainda houver piratas marcados.

Enquanto o altar está ativo, as atualizações da página, inclusive as da caçada fora dos menus, permitem verificar os prazos mesmo quando o navegador atrasa os temporizadores. Os envios podem demorar mais se o jogo parar de atualizar. Uma aba congelada não executa a automação durante a suspensão. Caso a aba seja descartada ou recarregada, a autorização se perde.

No LionMultInstance, a opção **Comportamento → Janelas em Views fora da tela → Ritmo normal em todas as janelas** pode reduzir atrasos, com maior uso de CPU. A extensão mantém a configuração escolhida pelo usuário.

A extensão usa os botões do jogo. Ela reconhece 1★, 2★, 3★ e 4★ pelos respectivos valores de 1, 5, 20 e 60 pontos. Confere os identificadores visíveis, a quantidade e os pontos de cada lote de até 50 piratas. Mostra a prévia por pelo menos dois segundos e confere novamente antes de enviar. Aguarda a nova pontuação e a remoção dos piratas antes de prosseguir. Se a atualização não for confirmada em 30 segundos, encerra sem reenviar. Revise qualquer confirmação adicional apresentada pelo jogo.

A seleção segue as páginas disponíveis a partir da atual e respeita os filtros do jogo. A execução termina ao chegar a 40.000 ou quando nenhum pirata disponível cabe nos pontos restantes. Pode faltar pontuação se não houver uma combinação exata nas páginas restantes. A extensão não resgata bônus. Alterações na seleção, na conta ou na prévia podem interromper a execução.

**A confirmar** no jogo real — execução com a janela minimizada, eventuais diálogos após o envio, aceitação do sacrifício pelo servidor e atualização da lista após cada lote. Os testes de envio usaram apenas o simulador.

## Reposição e limites

- As regras ficam em `chrome.storage.local` no perfil do navegador. Ao recarregar, a extensão começa pausada. Confira as regras ao trocar de conta.
- A partir da versão 1.1.0, a aba pode ficar em segundo plano ou a janela minimizada. Os dois painéis podem ficar recolhidos. Durante o monitoramento, a seta de Automações oculta os controles e mantém os contadores disponíveis para leitura. Ao pausar, a extensão devolve o controle ao jogo. O consumo automático do jogo fica como estava.
- Deixe o Mercador no modo Lista. O monitor verifica o estoque em intervalos de cinco segundos e aguarda se houver uma janela, um menu ou aviso de reconexão aberto. Só uma aba por vez pode iniciar a reposição no mesmo contexto do navegador.
- O Chrome pode [atrasar temporizadores](https://developer.chrome.com/blog/timer-throttling-in-chrome-88) em segundo plano. Mudanças na interface também acionam verificações vencidas. A reposição depende das atualizações do jogo e fica interrompida enquanto a página estiver [congelada ou descartada](https://developer.chrome.com/docs/web-platform/page-lifecycle-api). Após um recarregamento, inicie novamente.
- A fila atende um item por vez pelo menu **Porto → Mercador**. O pedido fica visível por dois segundos antes da conferência final. Só são aceitos os 12 consumíveis cadastrados, com os preços em berries conferidos no jogo. Não há compras com diamantes.
- A meta é o estoque desejado por item. As reposições podem se repetir enquanto a extensão estiver ativa. Não há teto acumulado de gastos. Se faltar saldo, mudar o preço ou o estoque não confirmar a meta em 12 segundos, a extensão pausa. Confira o inventário e eventuais avisos antes de reiniciar.
- **A confirmar** no jogo real — aceitação do clique de compra pelo servidor, eventuais confirmações adicionais e permissão para usar automação externa. A validação de compras foi feita em uma página simulada.

## Desenvolvimento

Para desenvolver, use Node.js 24 e execute os comandos na raiz do repositório. O build atualiza `provisoes.js` a partir de `src/index.ts`.

```sh
npm install
npm run typecheck
npm test
npm run build
npm run simulator
```

O último comando serve apenas a página de teste e o script compilado em `http://127.0.0.1:48271/jogar`. O simulador usa armazenamento local próprio. Ele fornece Banquete do Baratie, Frasco Real e Remédio do Chopper com 3, 2 e 0 unidades. Configure respectivamente 5/10, 4/12 e 2/7. Espere pedidos de 7, 10 e 7 unidades e custo de ฿ 15.900. Recarregue para testar saldo insuficiente, preço alterado e falta de resposta.

Para testar o segundo plano, escolha **Consumir ao ocultar** com Automações recolhido. Inicie o monitoramento e alterne para outra aba por pelo menos 30 segundos. O simulador só baixa o estoque com a página oculta. Confira a marca **aba oculta · recolhido** nos três pedidos. Encerre o servidor com Ctrl+C.

Para testar o altar, use o cenário **Normal** e o limite de 4★. A barra simulada parte de 36.974 pontos. Espere um lote de 50 raros (+3.000) e um de três piratas (+26). Confira a parada em 40.000 e a sobra de um pirata de 1★ e dos três de 5★ a 7★. Recarregue e interrompa durante a prévia para conferir que nenhum lote foi enviado. Em **Sem resposta**, confira que houve só um envio após 30 segundos.

Repita com Automações recolhido. Recolha Provisões imediatamente após iniciar e minimize a janela durante a prévia. Ao voltar, confira a marca **aba oculta · recolhido** nos lotes registrados. A marca usa a visibilidade informada pelo navegador e o estado de Automações. Em outra execução, use **Parar** no painel compacto antes do primeiro envio e verifique que a barra permaneceu em 36.974.
