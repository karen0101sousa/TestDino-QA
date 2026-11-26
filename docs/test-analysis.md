# Análise de Testes - TestDino Demo Store

## 1. Objetivo

Analisar os principais fluxos da aplicação TestDino Demo Store, identificando comportamentos esperados, condições de teste e pontos que merecem atenção antes e durante a execução dos testes.

O trabalho contempla quatro módulos: Cadastro, Login, Catálogo e Carrinho. A análise serviu como base para a definição dos cenários e para a implementação da automação com Cypress.

## 2. Escopo

Foram considerados os seguintes módulos e funcionalidades:

| Módulo | Funcionalidades analisadas |
|---|---|
| Cadastro | Criação de conta e validação dos campos |
| Login | Autenticação, acesso à conta e logout |
| Catálogo | Listagem de produtos, busca e filtro de preço |
| Carrinho | Adição, persistência, limites de quantidade e remoção de produtos |

O escopo priorizou os fluxos funcionais principais e situações de entrada válida e inválida. Não contempla uma avaliação completa de segurança, acessibilidade ou desempenho. O fluxo de checkout foi explorado manualmente, mas não foi automatizado.

## 3. Análise por módulo

### 3.1 Cadastro

**Objetivo:** avaliar o processo de criação de uma nova conta.

Pontos analisados:
- Quatro campos obrigatórios: nome, sobrenome, e-mail e senha.
- Regra de tamanho mínimo da senha (6 caracteres).
- Validação do formato do e-mail.
- Tentativa de cadastro com e-mail já existente, inclusive com variação de maiúsculas e minúsculas.
- Retorno apresentado após a criação da conta.

**Comportamentos observados na exploração:**
- As mensagens de validação são apresentadas em notificações temporárias (toasts).
- Com mais de um campo vazio, a aplicação apresenta apenas o primeiro erro.
- Após o cadastro, a pessoa não é autenticada automaticamente: a aplicação informa o sucesso e leva à tela de login.
- Um nome preenchido somente com espaços não é aceito.

**Ponto de atenção:** verificar se os dados informados são validados adequadamente e se o usuário cadastrado consegue, de fato, acessar a conta em seguida.

### 3.2 Login

**Objetivo:** avaliar a autenticação e o acesso à conta cadastrada.

Pontos analisados:
- Acesso com credenciais válidas.
- Tentativa de acesso com senha incorreta e com e-mail não cadastrado.
- Encerramento da sessão (logout).
- Acesso à área da conta.

**Comportamentos observados na exploração:**
- A mensagem de erro é a mesma para senha incorreta e para e-mail inexistente, o que evita revelar quais e-mails possuem cadastro.
- Não há opção de recuperação de senha.
- O acesso bem-sucedido apresenta uma notificação e leva à página inicial.
- A área da conta é acessada pelo ícone do usuário no cabeçalho e oferece Perfil, Pedidos, Endereços e Sair.

**Ponto de atenção:** a área da conta e a página de produto ficam em branco quando acessadas diretamente pela URL (BUG-001).

### 3.3 Catálogo

**Objetivo:** avaliar a navegação, a busca e o filtro de produtos.

Pontos analisados:
- Acesso à listagem pelo menu do cabeçalho.
- Busca por termo existente, inexistente e vazio.
- Filtro por faixa de preço, disponível em um painel que precisa ser aberto.
- Navegação até a página de cada produto.

**Comportamentos observados na exploração:**
- Não há divisão por categorias: todos os produtos aparecem em uma única listagem.
- A busca por termo inexistente apresenta a mensagem "No products found". A busca vazia não altera a listagem.
- O filtro de preço utiliza controles deslizantes de 0 a 2000, em passos de 50.

**Ponto de atenção:** os elementos do filtro só existem na página depois que o painel é aberto, e a página do produto não abre por acesso direto.

### 3.4 Carrinho

**Objetivo:** avaliar a manipulação de produtos no carrinho.

Pontos analisados:
- Adição de produto pela listagem e pela página do produto.
- Persistência do carrinho ao recarregar a página.
- Limite máximo de quantidade.
- Limite mínimo de quantidade.
- Remoção de produto.

**Comportamentos observados na exploração:**
- O carrinho funciona sem login, mas o prosseguimento para o pagamento exige autenticação.
- A quantidade máxima por produto é 9, com notificação ao ultrapassar o limite.
- O botão de diminuir fica desabilitado quando a quantidade é 1; a remoção ocorre pelo ícone de lixeira.
- A remoção apresenta duas notificações.
- O resumo do pedido apresenta subtotal, frete e total.

**Ponto de atenção:** na tentativa de concluir o pedido, a aplicação apresenta uma falha genérica (BUG-002).

## 4. Pontos de atenção e riscos identificados

Durante a análise e execução, foram observados aspectos que merecem atenção:

- Acesso direto a determinadas páginas (produto e conta) deixa a tela em branco.
- Conclusão do pedido no checkout não funciona no cenário observado.
- Clareza das mensagens apresentadas ao usuário.
- Dependência de dados de uma aplicação de terceiros (nomes e preços de produtos podem mudar e afetar os testes).

Os comportamentos identificados como problemas foram registrados separadamente no documento de bugs.

## 5. Estratégia de cobertura

A cobertura foi organizada por módulo, priorizando os fluxos principais e suas condições alternativas, com o uso de técnicas de teste:

- **Partição de equivalência:** campos vazios, e-mail inválido, busca com e sem resultado, credenciais incorretas.
- **Análise de valor limite:** senha com 5 e 6 caracteres; quantidade mínima (1) e máxima (9) no carrinho.
- **Regras de negócio:** e-mail duplicado, persistência do carrinho, remoção de itens.
- **Fluxo completo:** cadastro pela tela seguido de login.

**Observados na exploração e não automatizados:**
- Mensagens de campo obrigatório para sobrenome, e-mail e senha.
- Nome preenchido somente com espaços.
- Login com campos vazios.
- Busca vazia.
- Conferência do cálculo de subtotal e total do carrinho.
- Fluxo de checkout.

A automação foi implementada com Cypress e JavaScript, buscando validar os comportamentos esperados, identificar comportamentos inesperados e reutilizar funções auxiliares. A estratégia considera a automação como apoio à validação funcional, sem substituir a análise crítica do comportamento da aplicação.
