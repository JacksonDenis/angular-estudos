# Angular · aplicações e exemplos

Cada pasta tem seu próprio projeto. As aplicações Angular e os servidores simulados usam dependências locais separadas.

## Conteúdo

| Pasta | O que estudar | Revisão de origem |
| --- | --- | --- |
| [lista-de-tarefas](./lista-de-tarefas/) | Componentes para cadastrar, listar e remover tarefas. | [app-todo](https://github.com/JacksonDenis/app-todo/tree/5735553da7906f21edfb36b71523959d20238026) |
| [autenticacao-simulada](./autenticacao-simulada/) | Servidor de autenticação simulada e dados de teste. | [CURSO-ANGULAR](https://github.com/JacksonDenis/CURSO-ANGULAR/tree/91cee61d2b3fa5f2c1fb7b923973db0867987cd4) |
| [tema-escuro](./tema-escuro/) | Alternância de tema na interface. | [DarkTheme](https://github.com/JacksonDenis/DarkTheme/tree/6dffb1061899e1a9b70372f7c7a7b7188622e6c9) |
| [memoteca](./memoteca/) | Aplicação de citações com serviço HTTP e API local em JSON Server. | [MEMOTECA](https://github.com/JacksonDenis/MEMOTECA/tree/62a543a395c41bab1e7ed393e2905ea034714da7) |
| [primeiros-passos](./primeiros-passos/) | Componentes e vinculação de dados. | [meu-primeiro-projeto](https://github.com/JacksonDenis/meu-primeiro-projeto/tree/511ff66d4f715a8ccb7e8ab42c6a7a4fac4a48a0) |
| [formularios-reativos](./formularios-reativos/) | Formulários reativos. | [reactive](https://github.com/JacksonDenis/reactive/tree/f802c0a9a4c597e3561997453df7d39376d1f458) |
| [rotas](./rotas/) | Navegação, páginas e tratamento de rotas desconhecidas. | [routes](https://github.com/JacksonDenis/routes/tree/d72ca3c3b32476e7e7a23a587ee36f2775f4dddb) |

## Como executar

Na raiz do repositório, escolha uma aplicação. Por exemplo, para a lista de tarefas, use uma versão de Node.js compatível com o Angular 15 do projeto.

```sh
cd lista-de-tarefas
npm ci
npm start
```

Para a Memoteca, abra dois terminais. Execute `npm ci` e `npm start` primeiro em `memoteca/backend` e depois em `memoteca`. O servidor JSON usa a porta 3000. A autenticação simulada é um exemplo separado para testes locais.

### Autenticação simulada

Abra a pasta `autenticacao-simulada/AuthFront Login/curso-de-angular-fake-jwt-master` e execute `npm ci`. Defina as variáveis de ambiente `DEMO_EMAIL` e `DEMO_PASSWORD` na sessão do terminal com valores fictícios e execute `npm start`. Não use dados pessoais ou credenciais de outros serviços.

Nesta cópia, o servidor escuta apenas na interface local e gera uma nova chave de assinatura ao iniciar. Os tokens de uma execução anterior deixam de valer quando o processo reinicia.

## Histórico

Os links apontam para os commits usados na consolidação. Os repositórios originais preservam o histórico e as demais branches. A instalação das dependências é local. As pastas `node_modules` ficam fora do controle de versão.
