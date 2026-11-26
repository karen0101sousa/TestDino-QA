# Bugs e Evidências - TestDino Demo Store

## 1. Objetivo

Registrar os comportamentos inesperados identificados durante a exploração e a execução dos testes automatizados.

Os registros incluem o cenário relacionado, o comportamento observado, o resultado esperado e as evidências disponíveis.

## 2. BUG-001 - Tela em branco ao acessar diretamente a página de produto e a área da conta

**Cenário:** LOG-05 - [BUG] Acessar /account direto deve carregar a página e redirecionar ao login.

**Verificação complementar (manual, não automatizada):** acesso direto e atualização da página (F5) em `/product/jbl-charge-4-bluetooth-speaker`.

**Comportamento esperado:**
A aplicação deve carregar normalmente ao ser acessada pela URL. No caso de `/account` sem login, deve redirecionar para a tela de login. A página do produto deve ser exibida.

**Comportamento observado:**
Ao acessar essas páginas diretamente pela URL ou ao atualizá-las, a tela fica em branco. O console do navegador apresenta:

- `Uncaught SyntaxError: Unexpected token '<'` no arquivo `main.fcba10e5.js`.
- `Manifest: Line: 1, column: 1, Syntax error.` no arquivo `manifest.json`.

A navegação pelos cliques dentro da aplicação funciona normalmente, assim como o acesso direto a `/login`, `/signup`, `/products` e `/cart`.

**Resultado:** Falha na validação automatizada (LOG-05).

**Severidade sugerida:** Média.

**Status:** Registrado.

**Evidência:**
- Mensagens do console do navegador.
- Relatório de execução do Cypress.

**Observação:**
O padrão do erro sugere que arquivos da aplicação estão sendo entregues como conteúdo HTML nesses endereços, impedindo o carregamento do código principal. A causa técnica não foi confirmada e depende de investigação adicional. O impacto para o usuário é a impossibilidade de compartilhar o link de um produto ou de atualizar a página sem perder a tela.

---

## 3. BUG-002 - Falha ao concluir o pedido no checkout

**Cenário:** observado na exploração manual do checkout. Não automatizado.

**Comportamento esperado:**
Com o endereço informado e uma forma de pagamento selecionada, o pedido deve ser concluído e confirmado.

**Comportamento observado:**
Ao clicar em "Place Order", a aplicação apresenta a notificação `Failed to place order`. No monitoramento de rede do navegador, a requisição `POST https://storedemo-api.testdino.com/api/createOrder` retorna o status `401 Unauthorized`.

As formas de pagamento disponíveis são cartão de crédito, cartão de débito, net banking e pagamento na entrega. A reprodução com cada uma delas ainda não foi verificada individualmente.

**Resultado:** Fluxo de compra não concluído.

**Severidade sugerida:** Alta (provisória), pois impede a conclusão da compra.

**Status:** Em investigação.

**Evidência:**
- Notificação `Failed to place order` apresentada na tela.
- Status `401` da requisição `createOrder` no monitoramento de rede.

**Observação:**
O status 401 indica que a API recusou o pedido por falta de autenticação válida. Ainda não foi verificado se o token ou cookie de autenticação é enviado na requisição, o que permitiria distinguir um defeito na aplicação de uma restrição do ambiente de demonstração. A mensagem apresentada ao usuário é genérica e não indica a causa.

---

## 4. Observações de qualidade e testabilidade

Pontos identificados que não foram classificados como bugs, mas que merecem atenção:

| ID | Observação | Impacto |
|---|---|---|
| OBS-001 | A mensagem de e-mail duplicado ("User already Exist") apresenta inconsistência de capitalização e de concordância. | Baixo (texto). |
| OBS-002 | A remoção de um item do carrinho apresenta duas notificações ("Item removed from cart" e "Removed from cart"). | Baixo (redundância). |
| OBS-003 | As notificações (toasts) não possuem `data-testid`, e suas classes de estilo são geradas automaticamente. A localização depende do atributo de acessibilidade `role="status"` e do texto. | Testabilidade. |
| OBS-004 | Os itens do menu da conta compartilham o mesmo `data-testid` (`menu-item-label`), o que exige localizar o item pelo texto. | Testabilidade. |
| OBS-005 | O `data-testid` do botão de filtros está no texto "Filters" e não no botão que o contém. | Testabilidade. |

---

## 5. Considerações finais

Os problemas registrados foram identificados durante a exploração e a execução dos testes.

A falha do LOG-05 foi mantida na suíte para preservar a capacidade de detectar o comportamento inesperado. Os registros não representam, por si só, uma confirmação da causa técnica dos problemas, que depende de investigação adicional.

A documentação das evidências permite comunicar os resultados de forma objetiva e apoiar uma eventual análise pelo time de desenvolvimento.
