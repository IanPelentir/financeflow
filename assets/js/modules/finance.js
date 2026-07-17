import Storage from '../services/storage.js';

const Finance = {
    transactions: [],

    init() {
        this.transactions = Storage.load('transactions');
        
        // Se estiver vazio, popula com dados de demonstração
        if (this.transactions.length === 0) {
            this.seedDemoData();
            this.transactions = Storage.load('transactions');
        }
    },

    seedDemoData() {
        const demoTransactions = [];
        const categories = {
            receita: ['salario', 'freelance', 'investimento'],
            despesa: ['alimentacao', 'transporte', 'moradia', 'lazer', 'saude', 'educacao', 'outros']
        };

        const today = new Date();
        
        // Gerar transações para os últimos 6 meses
        for (let i = 5; i >= 0; i--) {
            const date = new Date(today.getFullYear(), today.getMonth() - i, 10);
            const monthStr = date.toISOString().split('T')[0];

            // Receitas fixas mensais
            demoTransactions.push({
                id: `demo-sal-${i}`,
                titulo: 'Salário Mensal',
                valor: 6500.00,
                tipo: 'receita',
                categoria: 'salario',
                data: monthStr
            });

            if (i % 2 === 0) {
                demoTransactions.push({
                    id: `demo-free-${i}`,
                    titulo: 'Projeto Freelance UX',
                    valor: 1200.00 + (i * 100),
                    tipo: 'receita',
                    categoria: 'freelance',
                    data: new Date(today.getFullYear(), today.getMonth() - i, 20).toISOString().split('T')[0]
                });
            }

            // Despesas mensais
            demoTransactions.push({
                id: `demo-mor-${i}`,
                titulo: 'Aluguel + Condomínio',
                valor: 2200.00,
                tipo: 'despesa',
                categoria: 'moradia',
                data: monthStr
            });

            demoTransactions.push({
                id: `demo-ali-${i}`,
                titulo: 'Supermercado Mensal',
                valor: 800.00 + (Math.random() * 200),
                tipo: 'despesa',
                categoria: 'alimentacao',
                data: new Date(today.getFullYear(), today.getMonth() - i, 5).toISOString().split('T')[0]
            });

            demoTransactions.push({
                id: `demo-laz-${i}`,
                titulo: 'Restaurantes e Lazer',
                valor: 350.00 + (Math.random() * 150),
                tipo: 'despesa',
                categoria: 'lazer',
                data: new Date(today.getFullYear(), today.getMonth() - i, 15).toISOString().split('T')[0]
            });

            demoTransactions.push({
                id: `demo-tra-${i}`,
                titulo: 'Combustível / Uber',
                valor: 250.00 + (Math.random() * 50),
                tipo: 'despesa',
                categoria: 'transporte',
                data: new Date(today.getFullYear(), today.getMonth() - i, 25).toISOString().split('T')[0]
            });

            if (i === 1 || i === 4) {
                demoTransactions.push({
                    id: `demo-sau-${i}`,
                    titulo: 'Consulta Médica / Remédios',
                    valor: 320.00,
                    tipo: 'despesa',
                    categoria: 'saude',
                    data: new Date(today.getFullYear(), today.getMonth() - i, 18).toISOString().split('T')[0]
                });
            }
        }

        Storage.save('transactions', demoTransactions);
    },

    getAll() {
        return this.transactions;
    },

    addTransaction(transaction) {
        const newTransaction = {
            id: String(Date.now()),
            ...transaction,
            valor: parseFloat(transaction.valor)
        };
        this.transactions.unshift(newTransaction);
        Storage.save('transactions', this.transactions);
        return newTransaction;
    },

    editTransaction(id, updatedFields) {
        this.transactions = this.transactions.map(t => {
            if (t.id === id) {
                return {
                    ...t,
                    ...updatedFields,
                    valor: parseFloat(updatedFields.valor)
                };
            }
            return t;
        });
        Storage.save('transactions', this.transactions);
    },

    deleteTransaction(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        Storage.save('transactions', this.transactions);
    },

    calculateTotals() {
        let income = 0;
        let expense = 0;

        this.transactions.forEach(t => {
            if (t.tipo === 'receita') {
                income += t.valor;
            } else if (t.tipo === 'despesa') {
                expense += t.valor;
            }
        });

        return {
            income,
            expense,
            balance: income - expense
        };
    },

    getFiltered(filter) {
        if (filter === 'receita') {
            return this.transactions.filter(t => t.tipo === 'receita');
        }
        if (filter === 'despesa') {
            return this.transactions.filter(t => t.tipo === 'despesa');
        }
        return this.transactions;
    },

    search(query) {
        const cleanQuery = query.toLowerCase().trim();
        if (!cleanQuery) return this.transactions;

        return this.transactions.filter(t => 
            t.titulo.toLowerCase().includes(cleanQuery) || 
            t.categoria.toLowerCase().includes(cleanQuery) ||
            String(t.valor).includes(cleanQuery)
        );
    },

    getMonthlyData(monthsLimit = 6) {
        const monthlyMap = {};
        const monthsNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        
        // Inicializar os últimos X meses
        const today = new Date();
        for (let i = monthsLimit - 1; i >= 0; i--) {
            const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            monthlyMap[key] = {
                label: `${monthsNames[d.getMonth()]}/${String(d.getFullYear()).substring(2)}`,
                income: 0,
                expense: 0,
                balance: 0
            };
        }

        // Popular valores
        this.transactions.forEach(t => {
            const date = new Date(t.data);
            if (isNaN(date.getTime())) return;
            
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (monthlyMap[key]) {
                if (t.tipo === 'receita') {
                    monthlyMap[key].income += t.valor;
                } else if (t.tipo === 'despesa') {
                    monthlyMap[key].expense += t.valor;
                }
            }
        });

        // Calcular saldos acumulados e transformar em array ordenado
        const keys = Object.keys(monthlyMap).sort();
        let runningBalance = 0;
        
        return keys.map(key => {
            const monthData = monthlyMap[key];
            monthData.balance = monthData.income - monthData.expense;
            return monthData;
        });
    },

    getCategoryData() {
        const categoryMap = {};
        
        // Apenas despesas do mês atual ou gerais
        this.transactions.forEach(t => {
            if (t.tipo === 'despesa') {
                const cat = t.categoria;
                categoryMap[cat] = (categoryMap[cat] || 0) + t.valor;
            }
        });

        const labels = Object.keys(categoryMap);
        const values = Object.values(categoryMap);

        return { labels, values };
    },

    getTopExpenseCategory() {
        const { labels, values } = this.getCategoryData();
        if (labels.length === 0) return 'Nenhuma';

        let maxVal = -1;
        let maxIndex = 0;
        
        values.forEach((val, idx) => {
            if (val > maxVal) {
                maxVal = val;
                maxIndex = idx;
            }
        });

        const catNames = {
            alimentacao: 'Alimentação',
            transporte: 'Transporte',
            moradia: 'Moradia',
            lazer: 'Lazer',
            saude: 'Saúde',
            educacao: 'Educação',
            outros: 'Outros'
        };

        const topCat = labels[maxIndex];
        return catNames[topCat] || topCat;
    },

    getSavingsRate() {
        const { income, expense } = this.calculateTotals();
        if (income === 0) return 0;
        const rate = ((income - expense) / income) * 100;
        return Math.max(0, parseFloat(rate.toFixed(1)));
    }
};

export default Finance;