# TestDino Demo Store - Automação de Testes Web com Cypress

## Sobre o projeto

Projeto de automação de testes funcionais desenvolvido sobre a aplicação web TestDino Demo Store, uma loja de demonstração de eletrônicos, com o objetivo de validar fluxos de e-commerce, identificar comportamentos inesperados e exercitar práticas de Quality Assurance (QA).

A automação foi desenvolvida com Cypress e JavaScript, contemplando quatro módulos principais: Cadastro, Login, Catálogo e Carrinho.

Mais do que automatizar cenários, o projeto busca demonstrar a aplicação do pensamento crítico de QA durante a exploração, a análise e a execução dos testes.

Aplicação testada: https://storedemo.testdino.com

## Objetivos

- Planejar e executar testes funcionais.
- Identificar comportamentos inesperados e possíveis problemas de negócio.
- Desenvolver habilidades em automação com Cypress.
- Organizar testes de forma reutilizável e sustentável.
- Documentar resultados, decisões e problemas encontrados.

## Escopo dos testes

| Módulo | Cobertura |
|---|---|
| Cadastro | Criação de contas e validações dos dados cadastrais |
| Login | Autenticação, validação de credenciais e logout |
| Catálogo | Listagem, busca e filtro de preço |
| Carrinho | Adição, persistência, limites de quantidade e remoção de produtos |

## Tecnologias utilizadas

- **Cypress:** automação de testes web.
- **JavaScript:** linguagem utilizada na implementação.
- **Node.js:** ambiente de execução.
- **Git:** controle de versão.

## Estratégia de automação

Os testes foram organizados por módulos funcionais, com separação entre especificações, page objects, fixtures e utilitários.

- **Page Objects:** cada tela possui uma classe com seus seletores e ações, mantendo as asserções nas especificações.
- **Componentes reutilizáveis:** as mensagens da aplicação aparecem como notificações temporárias (toasts), verificadas por um único componente compartilhado.
- **Fixtures:** dados de teste e mensagens esperadas ficam em arquivos JSON, evitando textos repetidos nas especificações.
- **Comando personalizado:** usuários necessários como pré-condição são criados diretamente pela API, tornando cada cenário independente dos demais.

A execução contempla testes individuais e regressão da suíte completa.

## Configuração do ambiente

- Navegador: Chrome, em modo headless.
- Plataforma: Desktop (janela de 1280 x 720).
- Execução: Cypress via linha de comando.
- Dados de teste: usuários criados com e-mails únicos a cada execução.

## Estrutura do projeto

```
cypress/
├── e2e/
│   ├── cart/
│   ├── catalog/
│   ├── login/
│   └── register/
├── fixtures/
└── support/
    ├── pages/
    │   └── components/
    ├── utils/
    ├── commands.js
    └── e2e.js
docs/
```

## Resultados da execução

A suíte de regressão contemplou 24 execuções.

| Resultado | Quantidade |
|---|---|
| Aprovados | 23 |
| Reprovados | 1 |
| Total | 24 |

| Módulo | Testes | Aprovados | Reprovados |
|---|---|---|---|
| Cadastro | 9 | 9 | 0 |
| Login | 5 | 4 | 1 |
| Catálogo | 4 | 4 | 0 |
| Carrinho | 6 | 6 | 0 |

A falha existente (LOG-05) corresponde a um comportamento inesperado da aplicação e foi mantida na suíte para preservar a identificação do problema.

## Problemas identificados

- Tela em branco ao acessar diretamente (por link ou atualização da página) a página de um produto e a área da conta (BUG-001, coberto pelo teste LOG-05).
- Falha ao concluir o pedido no checkout, com a requisição de criação do pedido retornando 401 (BUG-002, observado na exploração manual e ainda em investigação).

Também foram registradas observações de qualidade e testabilidade. Os detalhes estão no documento de bugs.

## Documentação

A documentação complementar está disponível na pasta `docs/`:

| Documento | Descrição |
|---|---|
| test-analysis.md | Análise dos quatro módulos e pontos de atenção |
| test-scenarios.md | Cenários de testes funcionais e resultados |
| project-decisions.md | Decisões técnicas e estratégias adotadas |
| bugs.md | Registro dos problemas identificados e observações |

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Google Chrome instalado.

### Instalação

Clone o repositório e acesse a pasta do projeto.

Instale as dependências:

```bash
npm install
```

### Executar os testes

Para executar toda a suíte (regressão), sem abrir o navegador:

```bash
npm test
```

O comando equivale a `npx cypress run --browser chrome --headless`.

Para executar um módulo específico:

```bash
npx cypress run --browser chrome --headless --spec "cypress/e2e/cart/cart.cy.js"
```

Substitua `cart` e `cart.cy.js` pelo módulo desejado.

Para abrir o modo interativo do Cypress:

```bash
npx cypress open
```

### Resultado esperado

A regressão completa termina com 23 testes aprovados e 1 reprovado (LOG-05). A falha é esperada enquanto o comportamento descrito em BUG-001 existir na aplicação.

## Aprendizados e visão sobre QA

A exploração manual antes da automação foi decisiva. Foi ela que definiu os cenários, revelou os seletores disponíveis e mostrou o comportamento real da aplicação.

Em um caso, a execução contradisse uma anotação da exploração: a remoção de um item do carrinho não acontecia pelo botão de diminuir quantidade, e sim pela lixeira. O teste corrigiu a anotação e ainda gerou um cenário novo sobre o limite mínimo de quantidade.

A investigação de uma falha de automação, com o console do navegador, levou à descoberta de que o problema estava na aplicação e não no teste. O defeito foi registrado e a falha foi mantida na suíte, sem alterar as asserções para obter um resultado positivo.

Os resultados representam o comportamento observado durante a execução e não uma certificação de ausência de defeitos.

---

**Projeto desenvolvido para fins de estudo e construção de portfólio em Quality Assurance.**
