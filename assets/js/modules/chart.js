const Charts = {
    balanceChart: null,
    expenseChart: null,

    init(data) {
        this.configureDefaults();
        this.createBalanceChart(data.monthly);
        this.createExpenseChart(data.categories);
    },

    configureDefaults() {
        if (!window.Chart) return;

        // Configuração global da fonte
        window.Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        window.Chart.defaults.color = this.isDarkMode() ? '#9ca3af' : '#64748b';
        
        // Ajusta as cores de grades globalmente
        window.Chart.defaults.scale.grid.color = this.isDarkMode() ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
    },

    isDarkMode() {
        return document.documentElement.getAttribute('data-theme') === 'dark';
    },

    createBalanceChart(monthlyData) {
        const canvas = document.getElementById('balance-chart');
        if (!canvas || !window.Chart) return;

        const ctx = canvas.getContext('2d');
        const labels = monthlyData.map(d => d.label);
        const incomes = monthlyData.map(d => d.income);
        const expenses = monthlyData.map(d => d.expense);

        // Limpa gráfico anterior se existir
        if (this.balanceChart) {
            this.balanceChart.destroy();
        }

        // Gráfico de Linha Dupla (Receitas vs Despesas)
        this.balanceChart = new window.Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Receitas',
                        data: incomes,
                        borderColor: '#22c55e',
                        backgroundColor: 'rgba(34, 197, 94, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 3,
                        pointBackgroundColor: '#22c55e',
                        pointBorderColor: '#ffffff',
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Despesas',
                        data: expenses,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 3,
                        pointBackgroundColor: '#ef4444',
                        pointBorderColor: '#ffffff',
                        pointHoverRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                size: 12,
                                weight: 500
                            }
                        }
                    },
                    tooltip: {
                        padding: 12,
                        cornerRadius: 8,
                        backgroundColor: this.isDarkMode() ? '#1f2937' : '#0f172a',
                        titleFont: { weight: 'bold' },
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(context.parsed.y);
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
                            }
                        }
                    }
                }
            }
        });
    },

    createExpenseChart(categoryData) {
        const canvas = document.getElementById('expense-chart');
        if (!canvas || !window.Chart) return;

        const ctx = canvas.getContext('2d');
        const labels = categoryData.labels.map(l => this.formatCategoryLabel(l));
        const values = categoryData.values;

        // Limpa gráfico anterior se existir
        if (this.expenseChart) {
            this.expenseChart.destroy();
        }

        if (values.length === 0) {
            // Desenha um gráfico vazio de demonstração se não houver gastos
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        const colors = this.getCategoryColors(categoryData.labels);

        this.expenseChart = new window.Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: colors,
                    borderWidth: this.isDarkMode() ? 2 : 1,
                    borderColor: this.isDarkMode() ? '#111827' : '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: {
                                size: 11
                            }
                        }
                    },
                    tooltip: {
                        padding: 12,
                        cornerRadius: 8,
                        backgroundColor: this.isDarkMode() ? '#1f2937' : '#0f172a',
                        callbacks: {
                            label: function(context) {
                                const val = context.parsed;
                                return ' ' + context.label + ': ' + new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
                            }
                        }
                    }
                }
            }
        });
    },

    update(data) {
        this.configureDefaults();
        this.createBalanceChart(data.monthly);
        this.createExpenseChart(data.categories);
    },

    formatCategoryLabel(cat) {
        const mapping = {
            salario: 'Salário',
            freelance: 'Freelance',
            investimento: 'Investimento',
            alimentacao: 'Alimentação',
            transporte: 'Transporte',
            moradia: 'Moradia',
            lazer: 'Lazer',
            saude: 'Saúde',
            educacao: 'Educação',
            outros: 'Outros'
        };
        return mapping[cat] || cat;
    },

    getCategoryColors(categories) {
        const colorPalette = {
            salario: '#22c55e',
            freelance: '#10b981',
            investimento: '#06b6d4',
            alimentacao: '#f59e0b',
            transporte: '#3b82f6',
            moradia: '#6366f1',
            lazer: '#ec4899',
            saude: '#ef4444',
            educacao: '#8b5cf6',
            outros: '#9ca3af'
        };

        return categories.map(cat => colorPalette[cat] || '#64748b');
    }
};

export default Charts;
export { Charts };