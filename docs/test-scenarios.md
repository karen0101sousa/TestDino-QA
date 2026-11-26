# Cenários de Testes - TestDino Demo Store

## 1. Cadastro

| ID | Cenário | Técnica | Resultado esperado | Resultado obtido |
|---|---|---|---|---|
| REG-01 | Cadastro com dados válidos | Caminho feliz | Notificação de sucesso e redirecionamento para a tela de login. | Aprovado. |
| REG-02 | Cadastro com e-mail já cadastrado | Regra de negócio | Recusar o cadastro e informar que o usuário já existe. | Aprovado. |
| REG-03 | Cadastro com e-mail já cadastrado, em maiúsculas | Regra de negócio | Reconhecer o e-mail como duplicado. | Aprovado. |
| REG-04 | Cadastro com o nome vazio | Partição de equivalência | Informar que o nome é obrigatório. | Aprovado. |
| REG-05 | Cadastro com senha de 5 caracteres | Valor limite | Recusar e informar o tamanho mínimo da senha. | Aprovado. |
| REG-06 | Cadastro com senha de 6 caracteres | Valor limite | Aceitar o cadastro. | Aprovado. |
| REG-07 | Cadastro com e-mail em formato inválido | Partição de equivalência | Informar que o e-mail é inválido. | Aprovado. |
| REG-08 | Envio do formulário totalmente vazio | Partição de equivalência | Apresentar apenas o primeiro erro de validação. | Aprovado. |
| REG-09 | Cadastro pela tela seguido de login | Fluxo completo | O usuário cadastrado consegue fazer login. | Aprovado. |

## 2. Login

| ID | Cenário | Técnica | Resultado esperado | Resultado obtido |
|---|---|---|---|---|
| LOG-01 | Login com credenciais válidas | Caminho feliz | Notificação de sucesso e redirecionamento para a página inicial. | Aprovado. |
| LOG-02 | Login com senha incorreta | Partição de equivalência | Informar credenciais inválidas e permanecer no login. | Aprovado. |
| LOG-03 | Login com e-mail não cadastrado | Partição de equivalência | Informar credenciais inválidas e permanecer no login. | Aprovado. |
| LOG-04 | Logout | Fluxo principal | Encerrar a sessão e informar o sucesso. | Aprovado. |
| LOG-05 | Acesso direto a /account sem login | Regra de negócio | Carregar a aplicação e redirecionar para o login. | Falhou: a página fica em branco (BUG-001). |

## 3. Catálogo

| ID | Cenário | Técnica | Resultado esperado | Resultado obtido |
|---|---|---|---|---|
| CAT-01 | Acesso à listagem pelo menu do cabeçalho | Fluxo principal | Exibir a listagem de produtos em /products. | Aprovado. |
| CAT-02 | Busca por termo existente | Partição de equivalência | Exibir apenas o produto correspondente. | Aprovado. |
| CAT-03 | Busca por termo inexistente | Partição de equivalência | Informar que nenhum produto foi encontrado. | Aprovado. |
| CAT-04 | Filtro por preço máximo | Regra de negócio | Exibir somente produtos com preço até o valor definido. | Aprovado. |

## 4. Carrinho

| ID | Cenário | Técnica | Resultado esperado | Resultado obtido |
|---|---|---|---|---|
| CART-01 | Adicionar produto pela listagem | Caminho feliz | O produto, com nome e preço, aparece no carrinho. | Aprovado. |
| CART-02 | Adicionar produto pela página do produto | Caminho feliz | O produto, com nome e preço, aparece no carrinho. | Aprovado. |
| CART-03 | Recarregar a página do carrinho | Persistência de estado | O produto permanece no carrinho. | Aprovado. |
| CART-04 | Ultrapassar o limite de 9 unidades | Valor limite (máximo) | Manter 9 unidades e informar o limite. | Aprovado. |
| CART-05 | Remover o produto pela lixeira | Fluxo principal | Remover o produto e informar a remoção. | Aprovado. |
| CART-06 | Diminuir a quantidade abaixo de 1 | Valor limite (mínimo) | Botão de diminuir desabilitado com quantidade 1. | Aprovado. |

## 5. Resultado geral

A suíte de regressão contemplou 24 execuções:

- 23 testes aprovados.
- 1 teste reprovado.
- A falha está relacionada ao módulo de Login (LOG-05) e foi mantida para preservar a identificação do comportamento inesperado, sem alteração da validação automatizada para mascarar o problema.

**Observação:** os resultados representam o comportamento observado durante a execução dos testes e não uma certificação de ausência de defeitos nos módulos avaliados.
