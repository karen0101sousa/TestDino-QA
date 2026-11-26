# Decisões do Projeto - TestDino Demo Store

## 1. Escolha da aplicação

Foi escolhida a TestDino Demo Store por simular um e-commerce de eletrônicos, com fluxos que permitem explorar diferentes comportamentos funcionais, como cadastro, autenticação, navegação por catálogo, busca, filtro e carrinho.

A aplicação também disponibiliza atributos de teste (`data-testid`) na maior parte dos elementos principais, o que favorece a criação de seletores estáveis.

## 2. Escolha do Cypress

O Cypress foi escolhido como ferramenta de automação por sua relevância no mercado de testes de software e por oferecer recursos para automação de aplicações web, como espera automática por elementos, asserções com novas tentativas e execução por linha de comando.

A escolha também teve como objetivo desenvolver conhecimentos práticos em localização de elementos, interações, asserções, interceptação de requisições e organização dos testes.

## 3. Escolha do JavaScript

O JavaScript foi utilizado para implementar os testes por ser a linguagem nativa do Cypress, permitindo trabalhar com módulos, classes e reutilização de código.

## 4. Estratégia de automação

A automação foi organizada por módulos funcionais:

- Cadastro
- Login
- Catálogo
- Carrinho

Essa divisão facilita a manutenção e a identificação de falhas por funcionalidade.

Principais decisões de organização:

- **Page Objects:** cada tela possui uma classe com seus seletores e ações. As asserções permanecem nas especificações, de modo que o teste descreva o comportamento esperado e a página descreva como interagir.
- **Componentes compartilhados:** as mensagens da aplicação aparecem como notificações temporárias. Um componente único verifica essas mensagens, evitando repetição.
- **Fixtures:** dados de teste e textos esperados ficam em arquivos JSON. Uma alteração de mensagem é corrigida em um único lugar.
- **Independência dos cenários:** nenhum teste depende de dados deixados por outro. Os usuários necessários como pré-condição são criados diretamente pela API, por meio de um comando personalizado, com e-mails únicos gerados a cada execução. O Cypress também limpa o estado do navegador entre os testes.
- **Reaproveitamento:** funções utilitárias (geração de e-mail único, conversão de preço) e passos recorrentes dentro das especificações evitam duplicação.

## 5. Estratégia de execução

Os testes foram executados individualmente durante o desenvolvimento e, posteriormente, em conjunto para avaliar a regressão da suíte.

A regressão completa é executada em Chrome, em modo headless, por meio de um atalho no `package.json` (`npm test`).

## 6. Tratamento de falhas

As falhas encontradas foram mantidas na automação quando representavam comportamentos inesperados da aplicação.

Não foram alteradas as asserções apenas para obter um resultado positivo na execução. Os problemas identificados foram registrados para análise e comunicação.

Falhas causadas pelo próprio código de teste foram investigadas e corrigidas. Alguns exemplos:

- **Tamanho da janela:** com a janela padrão do Cypress, o menu e outros elementos não ficavam visíveis. O tamanho da janela passou a ser definido explicitamente (1280 x 720), tornando a execução previsível.
- **Painel de filtros:** os controles de preço só existem depois que o painel é aberto, e o teste passou a executar essa ação.
- **Valores guardados entre telas:** apelidos do Cypress refazem a consulta a cada uso. Valores que precisam atravessar páginas passaram a ser guardados em variáveis.
- **Variáveis de configuração:** a versão utilizada do Cypress não aceita mais variáveis de ambiente pelo método anterior; a URL da API passou a ser definida pelo mecanismo atual de valores expostos.

## 7. Decisões de escopo

O projeto priorizou a automação funcional dos quatro módulos selecionados, com poucos cenários bem escolhidos.

O fluxo de checkout foi explorado manualmente e não foi automatizado. A conclusão do pedido apresentou falha cuja causa ainda não foi isolada. Por isso, o problema foi registrado como achado da exploração, com a evidência disponível, em vez de gerar um teste automatizado cuja falha teria causa desconhecida.

Testes de API além da criação de usuários, testes de desempenho, acessibilidade e execução em outros navegadores ou tamanhos de tela ficaram fora deste projeto.

A página de produto não abre por acesso direto (BUG-001). Por isso, os testes chegam a ela clicando na listagem, como uma pessoa usuária faria, e o defeito foi registrado em um único teste, em vez de repetido em cada cenário afetado.

## 8. Visão sobre o papel de QA

A automação foi utilizada como ferramenta de apoio à validação da aplicação, mas o trabalho não se limitou à implementação dos testes.

A exploração manual antes do código definiu o escopo e revelou comportamentos que as primeiras impressões não mostravam, como o painel de filtros recolhido e a mensagem única de erro no login. Em um caso, a execução dos testes contradisse uma anotação da exploração, o que reforçou a importância de confrontar o que se acredita sobre o produto com o que ele realmente faz.

A análise do console do navegador durante a investigação de uma falha mostrou que a causa estava na aplicação, e não no teste. Essa distinção, entre falha de automação e defeito do produto, é parte central do trabalho de QA.

O projeto reforçou a importância de combinar conhecimento técnico, entendimento do produto e pensamento crítico para contribuir com a qualidade do software.
