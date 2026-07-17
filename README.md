# 📊 FinanceFlow — Dashboard Financeiro Pessoal

<p align="center">
  <img src="./assets/images/banner.png" alt="FinanceFlow Banner" width="100%" style="border-radius: 8px;" onerror="this.style.display='none'" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Conclu%C3%ADdo-success?style=for-the-badge&logoColor=white" alt="Status"/>
  <img src="https://img.shields.io/badge/Vanilla_JS-ES6_Modules-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS"/>
  <img src="https://img.shields.io/badge/CSS3-Modular-blue?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3 Modular"/>
  <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-green?style=for-the-badge" alt="MIT License"/>
</p>

---

## 📝 Sobre o Projeto

O **FinanceFlow** é um sistema completo e responsivo de gestão financeira pessoal e produtividade, desenvolvido integralmente com tecnologias nativas do desenvolvimento web (**Vanilla HTML, CSS e JavaScript**). 

A aplicação foi projetada para oferecer uma experiência de usuário (UX) premium, fluida e moderna, permitindo o acompanhamento em tempo real de receitas, despesas, metas financeiras de curto/longo prazo e tarefas de organização diária, tudo sem a necessidade de um servidor backend ativo (toda a persistência é tratada localmente).

---

## ✨ Funcionalidades

### 💵 Gestão Financeira
- **Controle de Transações**: Criação, edição e exclusão de receitas e despesas com categorização e datas personalizadas.
- **Filtros Rápidos e Busca**: Filtragem instantânea por tipo (*Todas*, *Receitas* ou *Despesas*) e pesquisa textual em tempo real por descrição, categoria ou valor.
- **Gráficos Dinâmicos**: Visualização interativa da evolução do saldo mensal (gráfico de linhas/barras) e distribuição de despesas por categoria (gráfico em rosca) utilizando **Chart.js**.

### 🎯 Metas Financeiras
- **Acompanhamento de Objetivos**: Criação e monitoramento de progresso de metas financeiras (ex: reserva de emergência, viagens).
- **Indicadores de Progresso**: Barras de progresso dinâmicas que indicam a porcentagem poupada em relação ao alvo definido.
- **Integração com o Dashboard**: Exibição da meta principal em destaque na tela inicial.

### 📝 Produtividade
- **Lista de Tarefas (ToDo List)**: Cadastro e organização de tarefas financeiras ou gerais.
- **Níveis de Prioridade**: Classificação de pendências em prioridade *Alta*, *Média* ou *Baixa*.
- **Ordenação Inteligente**: Exibição automática que prioriza tarefas não concluídas e, em seguida, ordena pela urgência (prioridade).

### ⚙️ Preferências e Dados
- **Customização do Perfil**: Alteração do nome de exibição do usuário com atualização imediata no painel.
- **Tema Escuro (Dark Mode)**: Suporte a temas *Claro*, *Escuro* e sincronização automática com a preferência de cor do *Sistema Operacional*.
- **Portabilidade de Dados**: Funcionalidade para exportar um backup completo de todos os dados salvos em formato JSON e botão para apagar todos os registros (limpeza do armazenamento local).

---

## 🛠️ Tecnologias

O projeto utiliza o mínimo de dependências externas para garantir máxima performance, segurança e fidelidade aos padrões modernos da web:

- **HTML5**: Estrutura semântica, acessível e otimizada.
- **CSS3 (Vanilla)**: Utilização de *CSS Variables* para o design system e temas, *CSS Grid* e *Flexbox* para layouts responsivos, além de transições nativas.
- **JavaScript (ES6+)**: Programação assíncrona, eventos customizados e manipulação avançada da DOM organizada em módulos independentes.
- **Chart.js (v4)**: Biblioteca leve e interativa para a plotagem dos relatórios gráficos de finanças.

---

## 📂 Estrutura do Projeto

A organização dos diretórios do projeto segue uma estrutura modular clara e de fácil manutenção:

```text
├── assets/
│   ├── css/
│   │   ├── reset.css        # Normalização de estilos globais
│   │   ├── variables.css    # Variáveis CSS, paleta de cores e tokens do design system
│   │   ├── layout.css       # Estruturação e containers globais (Sidebar, App, Grid)
│   │   ├── components.css   # Estilos individuais (cards, formulários, botões, modais)
│   │   ├── animations.css   # Efeitos de glow, transições, animações e toasts
│   │   └── responsive.css   # Regras de media queries e comportamento móvel
│   ├── fonts/               # Fontes locais/customizadas (opcional)
│   ├── icons/               # Ícones em formato vetorial SVG
│   ├── images/              # Banners e imagens estáticas auxiliares
│   └── js/
│       ├── services/
│       │   └── storage.js   # Serviço de comunicação direta com o LocalStorage
│       ├── modules/
│       │   ├── finance.js   # Regras de negócio de transações, saldos e filtros
│       │   ├── tasks.js     # Regras de negócio e ordenação das tarefas (ToDo)
│       │   ├── goals.js     # Regras de negócio de metas e progressos
│       │   ├── theme.js     # Gerenciamento de tema (Claro/Escuro/Sistema)
│       │   └── chart.js     # Configuração e renderização dos gráficos (Chart.js)
│       ├── ui/
│       │   └── ui.js        # Orquestrador da DOM: renderização de elementos e eventos
│       └── app.js           # Ponto de entrada (Entrypoint) da aplicação
├── index.html               # Arquivo HTML principal estruturado
└── README.md                # Documentação técnica do projeto
```

---

## 🏗️ Arquitetura

A arquitetura do **FinanceFlow** é baseada na separação de responsabilidades por camadas, simulando um padrão MVP (Model-View-Presenter) ou arquitetura orientada a serviços no ambiente Vanilla JS:

```mermaid
graph TD
    App[app.js - Entrypoint] -->|Inicializa| Storage[storage.js - LocalStorage Service]
    App -->|Instancia| Modules[Camada de Módulos / Lógica de Negócio]
    
    subgraph Modules [Camada de Módulos]
        Finance[finance.js]
        Tasks[tasks.js]
        Goals[goals.js]
        Theme[theme.js]
        Chart[chart.js]
    end

    App -->|Injeta Dependências em| UI[ui.js - View & Orchestrator]
    UI -->|Escuta e Manipula| DOM[Interface - HTML/DOM]
    UI -->|Solicita Dados e Mutação| Modules
    Modules -->|Salva e Recupera| Storage
```

1. **Camada de Dados (Storage Service)**: Encapsula as operações do `localStorage`, garantindo tratamento de erros e serialização/desserialização dos dados de forma segura.
2. **Camada de Negócio (Modules)**: Módulos JavaScript puros (ES Modules) contendo o estado lógico e os métodos para cálculo de balanços, geração de dados demo, ordenação de prioridades e geração de datasets estruturados.
3. **Camada de Apresentação (UI)**: O arquivo `ui.js` atua como o controlador central do DOM. Ele faz o cache das referências dos elementos, escuta interações do usuário (event listeners) e renderiza dinamicamente as alterações na tela ao chamar a camada de negócios correspondente.

---

## 🔄 Fluxo da Aplicação

O ciclo de vida da execução da página web segue os seguintes passos:

1. **Carregamento e Inicialização**: O `index.html` carrega `app.js` como um módulo. O `app.js` chama o método `.init()` de cada módulo (`Finance`, `Tasks`, `Goals`, `Theme`), os quais carregam dados do `Storage`. Se o `Storage` estiver vazio, dados fictícios de demonstração são gerados automaticamente (*seeding*).
2. **Renderização Inicial**: A classe `UI` é inicializada recebendo os módulos como injeção de dependências. Ela busca os elementos no DOM, renderiza os cards, tabelas de transações recentes, tarefas ordenadas, metas cadastradas e os gráficos estruturados.
3. **Loop de Eventos (User Interaction)**:
   - O usuário interage com a interface (ex: adiciona uma nova despesa ou marca uma tarefa como concluída).
   - O evento dispara um callback em `UI.js`.
   - A `UI` delega a alteração do dado chamando o módulo adequado (ex: `Finance.addTransaction()`).
   - O módulo altera o estado interno na memória da aplicação e salva a nova coleção no `Storage`.
   - A `UI` chama o método `refreshAll()` para re-renderizar de forma reativa os cards, tabelas e atualizar as informações visuais na tela imediatamente.

---

## 🎨 Organização CSS

Os estilos da aplicação foram fatiados em arquivos menores para evitar arquivos gigantescos de difícil manutenção, organizados por:

- **`variables.css`**: Define todas as variáveis CSS (`--color-primary`, `--color-background`, etc.) para o tema claro e escuro, além de espaçamentos padrão, sombras e transições.
- **`reset.css`**: Normaliza margens, preenchimentos e comportamentos padrão dos navegadores (Box Sizing, list styles, etc.).
- **`layout.css`**: Configura a estrutura base tridimensional da aplicação (a barra lateral `sidebar` e o contêiner principal `.app`).
- **`components.css`**: Aplica a identidade visual de todos os elementos visuais reutilizáveis, como cartões (*cards*), botões com micro-interações, formulários do modal, tabela de listagem e alertas.
- **`animations.css`**: Contém as definições de `@keyframes` para o fundo decorativo dinâmico (efeito *glow* e partículas flutuantes) e para a animação de entrada de notificações e diálogos.
- **`responsive.css`**: Implementa as adaptações de mídia (`@media`) que ajustam o layout para smartphones, tablets e desktops de telas largas.

---

## 💻 Organização JavaScript

O JavaScript é inteiramente modular, utilizando o padrão moderno `import`/`export` suportado nativamente pelos navegadores atuais:

- **`app.js`**: Ponto central responsável por orquestrar a carga de todos os módulos na sequência correta de inicialização.
- **`services/storage.js`**: Abstração utilitária das operações CRUD no armazenamento local do navegador.
- **`modules/finance.js`**: Gerencia o CRUD de transações, cálculos financeiros dinâmicos (receitas, despesas, balanço, taxa de economia e filtro de maior despesa por categoria).
- **`modules/tasks.js`**: Manipula o estado das tarefas e aplica algoritmo de peso de prioridades para ordenação antes de disponibilizar para visualização.
- **`modules/goals.js`**: Manipula as metas e calcula os saldos salvos em tempo de execução.
- **`modules/theme.js`**: Aplica os atributos de tema no elemento raiz `<html>` e despacha eventos customizados (`themeChanged`) para que os gráficos atualizem suas cores em tempo real.
- **`ui/ui.js`**: Cacheia elementos HTML, escuta cliques e formulários, renderiza listas, monta caixas de alertas (*toasts*) e atualiza saídas monetárias.

---

## 🧠 Princípios Utilizados

O desenvolvimento do código-fonte do **FinanceFlow** buscou alinhar-se às melhores práticas de engenharia de software:

- **SRP (Single Responsibility Principle)**: Cada classe ou módulo JavaScript possui uma única responsabilidade clara. A UI não calcula juros ou saldos, e os módulos de finanças não tocam em elementos do DOM.
- **DRY (Don't Repeat Yourself)**: Funções auxiliares para formatação de moedas (`formatCurrency`) e datas (`formatDate`) centralizadas para reaproveitamento geral.
- **Micro-interações & UX Premium**: Botões reagem instantaneamente com variações de cor e escala, transições suaves para abertura de modais e aparecimento de toasts dinâmicos.
- **Acessibilidade (a11y)**: Uso de atributos semânticos `aria-label`, marcações de botão para controles de abas e conformidade na navegação por teclado.

---

## 📱 Responsividade

A interface do FinanceFlow adapta-se de forma inteligente a telas de todas as dimensões:

- **Mobile (Telas até 768px)**: A barra lateral é ocultada e ativada por meio de um menu hambúrguer com overlay escurecido de fundo. Os cards de resumo são empilhados em uma única coluna para melhor legibilidade.
- **Tablet (Telas entre 769px e 1024px)**: Os cartões dividem-se em duas colunas, e o grid de gráficos redimensiona de forma proporcional.
- **Desktop (Acima de 1024px)**: Sidebar fixada na lateral esquerda e layout expandido horizontalmente com grids de até quatro colunas para visualização paralela de todos os dados do dashboard.

---

## ⚡ Performance

- **Zero Framework Overhead**: Sem o peso de frameworks como React, Angular ou Vue. O processamento inicial é extremamente ágil.
- **Code Splitting com ES Modules**: O navegador realiza o carregamento de arquivos sob demanda por meio de diretivas nativas.
- **Estilos Não Bloqueantes**: O CSS modularizado é processado de forma eficiente graças ao uso de variáveis compartilhadas e seletores focados em classe.
- **Manipulação de DOM Otimizada**: Uso de técnicas de cache de elementos e delegação de eventos nos contêineres pais (`transactionsTable` e `tasksList`) reduzindo o número de escutas ativas na memória.

---

## 🚀 Como Executar

Por ser um projeto puramente estático, você não precisa compilar nada para executar. Há duas formas simples de rodar a aplicação:

### Método 1: Abertura Direta
1. Faça o download ou clone este repositório.
2. Dê um duplo clique ou abra o arquivo `index.html` em qualquer navegador web de sua escolha.

### Método 2: Servidor Local (Recomendado)
Para garantir o correto funcionamento de recursos de módulos ES6 em navegadores rígidos que restringem requisições de arquivos locais (`file://`), execute um servidor HTTP simples no diretório do projeto:

```bash
# Se possuir o Python instalado
python -m http.server 8080

# Ou se possuir o Node.js/NPM (utilizando live-server ou similar)
npx live-server
```
Em seguida, acesse no seu navegador: `http://localhost:8080` (ou a porta correspondente).

---

## 🗺️ Roadmap

Próximas melhorias e implementações planejadas para a evolução da plataforma:

- [ ] **Categorização Inteligente**: Integração com APIs de inteligência artificial para categorização automática com base na descrição da transação.
- [ ] **Importação de Dados**: Suporte à leitura de extratos bancários em formato `.CSV` ou `.OFX`.
- [ ] **Gráficos Adicionais**: Comparativo de evolução anual e gráficos de barra empilhados de receita vs. despesa.
- [ ] **Metas Multicamadas**: Divisão de metas maiores em submetas ou tarefas financeiras vinculadas diretamente.

---

## 👨‍💻 Autor

Desenvolvido com carinho por **Ian Pelentir Ramos**. Entre em contato ou acompanhe meu trabalho:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/ianpelentir">
        <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
      </a>
    </td>
    <td align="center">
      <a href="https://www.linkedin.com/in/ianpelentirdev/">
        <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
      </a>
    </td>
  </tr>
</table>


