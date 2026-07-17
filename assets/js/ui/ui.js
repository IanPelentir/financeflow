const UI = {
    init(finance, tasks, theme, charts, goals) {
        this.finance = finance;
        this.tasks = tasks;
        this.theme = theme;
        this.charts = charts;
        this.goals = goals;

        this.cacheDOM();
        this.bindEvents();
        this.setupThemeListener();
        
        // Estado local da UI
        this.currentFilter = 'all';
        this.searchQuery = '';

        // Carrega estado inicial
        this.updateGreeting();
        this.refreshAll();
    },

    cacheDOM() {
        this.DOM = {
            // Sidebar e Layout
            sidebar: document.getElementById('sidebar'),
            sidebarOverlay: document.getElementById('sidebar-overlay'),
            hamburgerBtn: document.getElementById('hamburger-btn'),
            
            // Header e Busca
            searchForm: document.getElementById('search-form'),
            searchInput: document.getElementById('search-input'),
            themeToggleBtn: document.getElementById('theme-toggle-btn'),
            notificationsBtn: document.getElementById('notifications-btn'),
            notificationDot: document.getElementById('notification-dot'),
            userName: document.getElementById('user-name'),
            userAvatar: document.getElementById('user-avatar'),
            heroGreeting: document.getElementById('hero-greeting'),
            
            // Cards de Resumo
            balanceValue: document.getElementById('balance-value'),
            incomeValue: document.getElementById('income-value'),
            expenseValue: document.getElementById('expense-value'),
            goalValue: document.getElementById('goal-value'),
            goalProgressBar: document.getElementById('goal-progress-bar'),
            balanceTrend: document.getElementById('balance-trend'),
            incomeTrend: document.getElementById('income-trend'),
            expenseTrend: document.getElementById('expense-trend'),
            goalTrend: document.getElementById('goal-trend'),
            
            // Período dos Gráficos
            balanceChartPeriod: document.getElementById('balance-chart-period'),
            
            // Transações
            addTransactionBtn: document.getElementById('add-transaction-btn'),
            transactionFilters: document.getElementById('transaction-filters'),
            transactionsTable: document.getElementById('transactions-table'),
            transactionsEmpty: document.getElementById('transactions-empty'),
            
            // Tarefas
            taskCounter: document.getElementById('task-counter'),
            taskInputForm: document.getElementById('task-input-form'),
            taskInput: document.getElementById('task-input'),
            taskPriority: document.getElementById('task-priority'),
            tasksList: document.getElementById('tasks-list'),
            tasksEmpty: document.getElementById('tasks-empty'),
            
            // Relatórios
            reportMonthly: document.getElementById('report-monthly'),
            reportTopExpense: document.getElementById('report-top-expense'),
            reportSavings: document.getElementById('report-savings'),
            
            // Metas
            addGoalBtn: document.getElementById('add-goal-btn'),
            goalsList: document.getElementById('goals-list'),
            goalsEmpty: document.getElementById('goals-empty'),
            
            // Configurações
            settingsName: document.getElementById('settings-name'),
            exportDataBtn: document.getElementById('export-data-btn'),
            clearDataBtn: document.getElementById('clear-data-btn'),
            themeOptions: document.querySelectorAll('[data-theme-option]'),
            
            // Modais
            modalOverlay: document.getElementById('modal-overlay'),
            modal: document.getElementById('modal'),
            modalTitle: document.getElementById('modal-title'),
            modalClose: document.getElementById('modal-close'),
            transactionForm: document.getElementById('transaction-form'),
            goalForm: document.getElementById('goal-form'),
            modalCancel: document.getElementById('modal-cancel'),
            modalSubmit: document.getElementById('modal-submit'),
            goalModalCancel: document.getElementById('goal-modal-cancel'),
            
            // Modal Inputs (Transações)
            transactionId: document.getElementById('transaction-id'),
            transactionTitle: document.getElementById('transaction-title'),
            transactionValue: document.getElementById('transaction-value'),
            transactionType: document.getElementById('transaction-type'),
            transactionCategory: document.getElementById('transaction-category'),
            transactionDate: document.getElementById('transaction-date'),
            
            // Modal Inputs (Metas)
            goalId: document.getElementById('goal-id'),
            goalTitleInput: document.getElementById('goal-title'),
            goalTargetInput: document.getElementById('goal-target'),
            goalCurrentInput: document.getElementById('goal-current'),
            
            // Container Toasts
            toastContainer: document.getElementById('toast-container')
        };
    },

    bindEvents() {
        const { DOM } = this;

        // Hamburger Menu Mobile
        DOM.hamburgerBtn.addEventListener('click', () => this.openSidebar());
        DOM.sidebarOverlay.addEventListener('click', () => this.closeSidebar());

        // Navegação ativa da Sidebar com scroll suave e fechamento automático no mobile
        const menuLinks = DOM.sidebar.querySelectorAll('.menu a');
        menuLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                menuLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
                
                this.closeSidebar();
            });
        });

        // Clique no tema rápido do Header
        DOM.themeToggleBtn.addEventListener('click', () => {
            this.theme.toggle();
            this.showToast(`Tema alterado para ${this.theme.getCurrent() === 'dark' ? 'Escuro' : 'Claro'}`, 'info');
        });

        // Configurações de tema individuais
        DOM.themeOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                DOM.themeOptions.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                const val = opt.getAttribute('data-theme-option');
                this.theme.set(val);
                this.showToast(`Tema definido para ${val}`, 'info');
            });
        });

        // Barra de Busca
        DOM.searchForm.addEventListener('submit', (e) => e.preventDefault());
        DOM.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.renderFilteredTransactions();
        });

        // Filtros rápidos de Transação
        if (DOM.transactionFilters) {
            const chips = DOM.transactionFilters.querySelectorAll('.filter-chip');
            chips.forEach(chip => {
                chip.addEventListener('click', () => {
                    chips.forEach(c => c.classList.remove('active'));
                    chip.classList.add('active');
                    this.currentFilter = chip.getAttribute('data-filter');
                    this.renderFilteredTransactions();
                });
            });
        }

        // Nova Transação (Abrir Modal)
        DOM.addTransactionBtn.addEventListener('click', () => {
            this.openTransactionModal();
        });

        // Cancelar/Fechar Modal de Transação
        DOM.modalClose.addEventListener('click', () => this.hideModal());
        DOM.modalCancel.addEventListener('click', () => this.hideModal());
        DOM.goalModalCancel.addEventListener('click', () => this.hideModal());

        // Submit de Transação (Criar ou Editar)
        DOM.transactionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleTransactionSubmit();
        });

        // Nova Meta (Abrir Modal)
        DOM.addGoalBtn.addEventListener('click', () => {
            this.openGoalModal();
        });

        // Submit de Meta (Criar ou Editar)
        DOM.goalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleGoalSubmit();
        });

        // Adicionar Tarefa
        DOM.taskInputForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = DOM.taskInput.value;
            const priority = DOM.taskPriority.value;
            if (text.trim()) {
                this.tasks.addTask(text, priority);
                DOM.taskInput.value = '';
                this.refreshTasks();
                this.showToast('Tarefa adicionada com sucesso!', 'success');
            }
        });

        // Mudar nome do perfil em tempo real
        DOM.settingsName.addEventListener('change', (e) => {
            const newName = e.target.value.trim() || 'Usuário';
            localStorage.setItem('userName', newName);
            DOM.userName.textContent = newName;
            this.updateGreeting();
            this.showToast('Perfil atualizado!', 'success');
        });

        // Eventos na tabela de transações (Editar/Excluir via delegação de evento)
        DOM.transactionsTable.addEventListener('click', (e) => {
            const target = e.target.closest('button');
            if (!target) return;

            const id = target.getAttribute('data-id');
            const action = target.getAttribute('data-action');

            if (action === 'delete') {
                if (confirm('Tem certeza que deseja excluir esta transação?')) {
                    this.finance.deleteTransaction(id);
                    this.refreshAll();
                    this.showToast('Transação excluída!', 'success');
                }
            } else if (action === 'edit') {
                const transaction = this.finance.getAll().find(t => t.id === id);
                if (transaction) {
                    this.openTransactionModal(transaction);
                }
            }
        });

        // Eventos nas tarefas (Checkbox/Excluir via delegação)
        DOM.tasksList.addEventListener('click', (e) => {
            const target = e.target;
            const id = target.getAttribute('data-id');

            if (target.classList.contains('task-checkbox')) {
                this.tasks.toggleComplete(id);
                this.refreshTasks();
            } else if (target.closest('.delete-task-btn')) {
                const deleteBtn = target.closest('.delete-task-btn');
                const btnId = deleteBtn.getAttribute('data-id');
                if (confirm('Excluir esta tarefa?')) {
                    this.tasks.deleteTask(btnId);
                    this.refreshTasks();
                    this.showToast('Tarefa excluída!', 'success');
                }
            }
        });

        // Eventos nas Metas (Editar/Excluir via delegação)
        DOM.goalsList.addEventListener('click', (e) => {
            const target = e.target.closest('button');
            if (!target) return;

            const id = target.getAttribute('data-id');
            const action = target.getAttribute('data-action');

            if (action === 'delete') {
                if (confirm('Tem certeza que deseja excluir esta meta?')) {
                    this.goals.deleteGoal(id);
                    this.refreshAll();
                    this.showToast('Meta excluída!', 'success');
                }
            } else if (action === 'edit') {
                const goal = this.goals.getAll().find(g => g.id === id);
                if (goal) {
                    this.openGoalModal(goal);
                }
            }
        });

        // Exportar Dados
        DOM.exportDataBtn.addEventListener('click', () => this.exportData());

        // Limpar Tudo
        DOM.clearDataBtn.addEventListener('click', () => {
            if (confirm('ATENÇÃO: Isso apagará TODOS os seus dados salvos localmente de forma irreversível. Deseja continuar?')) {
                localStorage.clear();
                window.location.reload();
            }
        });

        // Mudar período do gráfico
        DOM.balanceChartPeriod.addEventListener('change', () => {
            this.refreshCharts();
        });
    },

    setupThemeListener() {
        // Alinha os botões das configurações com o tema carregado no init do Theme
        window.addEventListener('themeChanged', (e) => {
            const activeTheme = e.detail.theme;
            this.DOM.themeOptions.forEach(opt => {
                const optVal = opt.getAttribute('data-theme-option');
                if (optVal === activeTheme || (optVal === 'system' && localStorage.getItem('theme') === 'system')) {
                    opt.classList.add('active');
                } else {
                    opt.classList.remove('active');
                }
            });
            
            // Re-desenha gráficos para atualizar cores do grid e textos
            if (this.finance) {
                this.refreshCharts();
            }
        });
    },

    openSidebar() {
        this.DOM.sidebar.classList.add('active');
        this.DOM.sidebarOverlay.classList.add('active');
    },

    closeSidebar() {
        this.DOM.sidebar.classList.remove('active');
        this.DOM.sidebarOverlay.classList.remove('active');
    },

    openTransactionModal(transaction = null) {
        const { DOM } = this;
        DOM.modalTitle.textContent = transaction ? 'Editar Transação' : 'Nova Transação';
        DOM.transactionForm.style.display = 'flex';
        DOM.goalForm.style.display = 'none';

        if (transaction) {
            DOM.transactionId.value = transaction.id;
            DOM.transactionTitle.value = transaction.titulo;
            DOM.transactionValue.value = transaction.valor;
            DOM.transactionType.value = transaction.tipo;
            DOM.transactionCategory.value = transaction.categoria;
            DOM.transactionDate.value = transaction.data;
        } else {
            DOM.transactionId.value = '';
            DOM.transactionForm.reset();
            DOM.transactionDate.value = new Date().toISOString().split('T')[0];
        }

        DOM.modalOverlay.classList.add('active');
    },

    openGoalModal(goal = null) {
        const { DOM } = this;
        DOM.modalTitle.textContent = goal ? 'Editar Meta' : 'Nova Meta';
        DOM.transactionForm.style.display = 'none';
        DOM.goalForm.style.display = 'flex';

        if (goal) {
            DOM.goalId.value = goal.id;
            DOM.goalTitleInput.value = goal.titulo;
            DOM.goalTargetInput.value = goal.valorAlvo;
            DOM.goalCurrentInput.value = goal.valorAtual;
        } else {
            DOM.goalId.value = '';
            DOM.goalForm.reset();
        }

        DOM.modalOverlay.classList.add('active');
    },

    hideModal() {
        this.DOM.modalOverlay.classList.remove('active');
        this.DOM.transactionForm.reset();
        this.DOM.goalForm.reset();
    },

    handleTransactionSubmit() {
        const { DOM } = this;
        const id = DOM.transactionId.value;
        const data = {
            titulo: DOM.transactionTitle.value,
            valor: parseFloat(DOM.transactionValue.value),
            tipo: DOM.transactionType.value,
            categoria: DOM.transactionCategory.value,
            data: DOM.transactionDate.value
        };

        if (id) {
            this.finance.editTransaction(id, data);
            this.showToast('Transação atualizada!', 'success');
        } else {
            this.finance.addTransaction(data);
            this.showToast('Transação criada!', 'success');
        }

        this.hideModal();
        this.refreshAll();
    },

    handleGoalSubmit() {
        const { DOM } = this;
        const id = DOM.goalId.value;
        const data = {
            titulo: DOM.goalTitleInput.value,
            valorAlvo: parseFloat(DOM.goalTargetInput.value),
            valorAtual: parseFloat(DOM.goalCurrentInput.value)
        };

        if (id) {
            this.goals.editGoal(id, data);
            this.showToast('Meta atualizada!', 'success');
        } else {
            this.goals.addGoal(data);
            this.showToast('Meta criada com sucesso!', 'success');
        }

        this.hideModal();
        this.refreshAll();
    },

    refreshAll() {
        this.updateCards();
        this.updateReports();
        this.renderFilteredTransactions();
        this.refreshTasks();
        this.refreshGoals();
        this.refreshCharts();
    },

    updateGreeting() {
        const hour = new Date().getHours();
        let greeting = 'Bom dia';
        if (hour >= 12 && hour < 18) {
            greeting = 'Boa tarde';
        } else if (hour >= 18 || hour < 5) {
            greeting = 'Boa noite';
        }
        
        const savedName = localStorage.getItem('userName') || 'Usuário';
        this.DOM.settingsName.value = savedName;
        this.DOM.userName.textContent = savedName;
        this.DOM.heroGreeting.textContent = `${greeting}, ${savedName}`;
        this.DOM.userAvatar.innerHTML = `<span>${savedName.charAt(0).toUpperCase()}</span>`;
    },

    updateCards() {
        const totals = this.finance.calculateTotals();
        this.DOM.balanceValue.textContent = this.formatCurrency(totals.balance);
        this.DOM.incomeValue.textContent = this.formatCurrency(totals.income);
        this.DOM.expenseValue.textContent = this.formatCurrency(totals.expense);

        // Atualiza a Meta Principal
        const mainGoal = this.goals.getMainGoal();
        if (mainGoal) {
            const pct = Math.min(100, Math.round((mainGoal.valorAtual / mainGoal.valorAlvo) * 100));
            this.DOM.goalValue.textContent = this.formatCurrency(mainGoal.valorAlvo);
            this.DOM.goalProgressBar.style.width = `${pct}%`;
            this.DOM.goalTrend.textContent = `${pct}%`;
            this.DOM.goalTrend.className = 'card-trend card-trend--up';
        } else {
            this.DOM.goalValue.textContent = 'R$ 0,00';
            this.DOM.goalProgressBar.style.width = '0%';
            this.DOM.goalTrend.textContent = '0%';
            this.DOM.goalTrend.className = 'card-trend';
        }

        // Calcula tendências básicas fictícias/históricas
        const monthly = this.finance.getMonthlyData(2);
        if (monthly.length >= 2) {
            const lastMonth = monthly[0];
            const currMonth = monthly[1];
            
            const calcTrend = (curr, prev) => {
                if (prev === 0) return 0;
                return Math.round(((curr - prev) / prev) * 100);
            };

            const incTrend = calcTrend(currMonth.income, lastMonth.income);
            const expTrend = calcTrend(currMonth.expense, lastMonth.expense);
            const balTrend = calcTrend(currMonth.balance, lastMonth.balance);

            this.setTrendUI(this.DOM.balanceTrend, balTrend);
            this.setTrendUI(this.DOM.incomeTrend, incTrend);
            this.setTrendUI(this.DOM.expenseTrend, expTrend, true); // true = despesa subindo é vermelho
        }
    },

    setTrendUI(el, val, isExpense = false) {
        let text = `${Math.abs(val)}%`;
        if (val > 0) text = `↑ ${text}`;
        else if (val < 0) text = `↓ ${text}`;
        else text = `— ${text}`;

        el.textContent = text;
        
        let isUpPositive = !isExpense;
        if ((val > 0 && isUpPositive) || (val < 0 && !isUpPositive)) {
            el.className = 'card-trend card-trend--up';
        } else if ((val < 0 && isUpPositive) || (val > 0 && !isUpPositive)) {
            el.className = 'card-trend card-trend--down';
        } else {
            el.className = 'card-trend';
        }
    },

    updateReports() {
        const totals = this.finance.calculateTotals();
        this.DOM.reportMonthly.textContent = this.formatCurrency(totals.balance);
        this.DOM.reportTopExpense.textContent = this.finance.getTopExpenseCategory();
        this.DOM.reportSavings.textContent = `${this.finance.getSavingsRate()}%`;
    },

    renderFilteredTransactions() {
        let list = this.finance.getAll();
        
        // Filtro de tipo
        if (this.currentFilter !== 'all') {
            list = list.filter(t => t.tipo === this.currentFilter);
        }

        // Filtro de busca
        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase().trim();
            list = list.filter(t => 
                t.titulo.toLowerCase().includes(q) ||
                t.categoria.toLowerCase().includes(q) ||
                String(t.valor).includes(q)
            );
        }

        const table = this.DOM.transactionsTable;
        
        // Remove registros antigos sem mexer no Empty State se for recarregar
        const rows = table.querySelectorAll('.transaction-row');
        rows.forEach(r => r.remove());

        if (list.length === 0) {
            this.DOM.transactionsEmpty.style.display = 'flex';
            return;
        }

        this.DOM.transactionsEmpty.style.display = 'none';

        const categoryIcons = {
            salario: '💵',
            freelance: '💻',
            investimento: '📈',
            alimentacao: '🍔',
            transporte: '🚗',
            moradia: '🏠',
            lazer: '🎉',
            saude: '💊',
            educacao: '🎓',
            outros: '📦'
        };

        const categoryNames = {
            salario: 'Salário',
            freelance: 'Freelance',
            investimento: 'Investimentos',
            alimentacao: 'Alimentação',
            transporte: 'Transporte',
            moradia: 'Moradia',
            lazer: 'Lazer',
            saude: 'Saúde',
            educacao: 'Educação',
            outros: 'Outros'
        };

        list.forEach(t => {
            const row = document.createElement('article');
            row.className = 'transaction-row';

            const symbol = t.tipo === 'receita' ? '+' : '-';
            const valueClass = t.tipo === 'receita' ? 'receita' : 'despesa';
            const formattedVal = `${symbol} ${this.formatCurrency(t.valor)}`;
            const icon = categoryIcons[t.categoria] || '💰';
            const displayCatName = categoryNames[t.categoria] || t.categoria;

            row.innerHTML = `
                <div class="transaction-icon card-icon--${t.tipo === 'receita' ? 'income' : 'expense'}">${icon}</div>
                <div class="transaction-info">
                    <h4 class="transaction-title">${t.titulo}</h4>
                    <span class="transaction-category">${displayCatName}</span>
                </div>
                <div class="transaction-date">${this.formatDate(t.data)}</div>
                <div class="transaction-amount ${valueClass}">${formattedVal}</div>
                <div class="transaction-actions">
                    <button class="icon-btn" data-id="${t.id}" data-action="edit" aria-label="Editar">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn" data-id="${t.id}" data-action="delete" aria-label="Excluir">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            `;
            table.appendChild(row);
        });
    },

    refreshTasks() {
        const list = this.tasks.getAll();
        const container = this.DOM.tasksList;
        
        // Limpa lista de tarefas antigas
        const items = container.querySelectorAll('.task-item');
        items.forEach(i => i.remove());

        // Atualiza cabeçalho de tarefas
        const pendingCount = this.tasks.getPendingCount();
        this.DOM.taskCounter.textContent = `${pendingCount} pendente${pendingCount !== 1 ? 's' : ''}`;

        if (list.length === 0) {
            this.DOM.tasksEmpty.style.display = 'flex';
            return;
        }

        this.DOM.tasksEmpty.style.display = 'none';

        list.forEach(task => {
            const item = document.createElement('article');
            item.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            const isChecked = task.completed ? 'checked' : '';

            item.innerHTML = `
                <div class="task-checkbox-wrapper">
                    <input type="checkbox" class="task-checkbox" data-id="${task.id}" ${isChecked}>
                </div>
                <div class="task-text">${task.text}</div>
                <span class="task-priority-badge ${task.priority}">${task.priority}</span>
                <div class="task-actions">
                    <button class="icon-btn delete-task-btn" data-id="${task.id}" aria-label="Excluir tarefa">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </div>
            `;
            container.appendChild(item);
        });
    },

    refreshGoals() {
        const list = this.goals.getAll();
        const container = this.DOM.goalsList;

        const items = container.querySelectorAll('.goal-item');
        items.forEach(i => i.remove());

        if (list.length === 0) {
            this.DOM.goalsEmpty.style.display = 'flex';
            return;
        }

        this.DOM.goalsEmpty.style.display = 'none';

        list.forEach(goal => {
            const pct = Math.min(100, Math.round((goal.valorAtual / goal.valorAlvo) * 100));
            const item = document.createElement('article');
            item.className = 'goal-item';

            item.innerHTML = `
                <div class="goal-item-header">
                    <h4 class="goal-item-title">${goal.titulo}</h4>
                    <span class="goal-item-progress-text">${pct}%</span>
                </div>
                <div class="goal-progress">
                    <div class="goal-progress-bar" style="width: ${pct}%"></div>
                </div>
                <div class="goal-item-values">
                    <span>${this.formatCurrency(goal.valorAtual)} salvos</span>
                    <span>Alvo: ${this.formatCurrency(goal.valorAlvo)}</span>
                </div>
                <div class="goal-item-actions">
                    <button class="icon-btn" data-id="${goal.id}" data-action="edit" aria-label="Editar">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn" data-id="${goal.id}" data-action="delete" aria-label="Excluir">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            `;
            container.appendChild(item);
        });
    },

    refreshCharts() {
        if (!this.charts) return;

        const limit = parseInt(this.DOM.balanceChartPeriod.value);
        const chartData = {
            monthly: this.finance.getMonthlyData(limit),
            categories: this.finance.getCategoryData()
        };

        this.charts.update(chartData);
    },

    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },

    formatDate(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    },

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        
        toast.innerHTML = `
            <div class="toast-content">${message}</div>
        `;
        
        this.DOM.toastContainer.appendChild(toast);
        
        // Força repaint para transição funcionar
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove toast após 3.5 segundos
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    },

    exportData() {
        const data = {
            transactions: this.finance.getAll(),
            tasks: this.tasks.getAll(),
            goals: this.goals.getAll(),
            theme: localStorage.getItem('theme') || 'system',
            userName: localStorage.getItem('userName') || 'Usuário'
        };

        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute('href', jsonString);
        downloadAnchor.setAttribute('download', `financeflow-backup-${new Date().toISOString().split('T')[0]}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        this.showToast('Backup gerado e baixado!', 'success');
    }
};

export default UI;
export { UI };