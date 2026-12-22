# Provisões para One Idle Piece

Extensão para Chrome que usa o Mercador Bartolo para repor seis curas, quatro frascos e dois revives. Você escolhe os itens e define o estoque mínimo e a meta de cada um no painel dentro do jogo.

## Instalação no Chrome

1. [Baixe o ZIP da extensão](https://github.com/lioncodetech/oneidlepiece-qualidade-de-vida/archive/refs/heads/main.zip) e extraia os arquivos em uma pasta permanente.
2. Abra `chrome://extensions` e ative o modo do desenvolvedor.
3. Clique em **Carregar sem compactação** e escolha a pasta extraída que contém `manifest.json` e `provisoes.js`. A extensão já está compilada.
4. Recarregue [o jogo](https://oneidlepiece.com/jogar). No painel **Provisões**, marque as curas, frascos e revives que quiser repor. Arraste pelo cabeçalho ou recolha pelo botão de menos.
5. Preencha **Mínimo** e **Até** em unidades inteiras. Com mínimo 100 e meta 500, a extensão espera o estoque cair abaixo de 100. Se restarem 93 unidades, ela compra 407.
6. Confira o custo e clique em **Salvar e iniciar**. Se o estoque estiver oculto, abra **Automações** no jogo para ver os valores antes de iniciar. Use **Pausar** para mudar os limites. Pausar não cancela pedidos que já foram enviados.

Para atualizar a versão carregada pela pasta do projeto, clique em **Recarregar** no cartão Provisões em `chrome://extensions` e recarregue o jogo. Se usou o ZIP, atualize os arquivos da pasta instalada antes de recarregar.

## Funcionamento e limites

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
