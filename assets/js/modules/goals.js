import Storage from '../services/storage.js';

const Goals = {
    goals: [],

    init() {
        this.goals = Storage.load('goals');

        // Se estiver vazio, popula com metas de demonstração
        if (this.goals.length === 0) {
            this.seedDemoGoals();
            this.goals = Storage.load('goals');
        }
    },

    seedDemoGoals() {
        const demoGoals = [
            {
                id: 'demo-goal-1',
                titulo: 'Reserva de Emergência',
                valorAlvo: 15000.00,
                valorAtual: 9000.00
            },
            {
                id: 'demo-goal-2',
                titulo: 'Viagem de Férias',
                valorAlvo: 8000.00,
                valorAtual: 2400.00
            }
        ];
        Storage.save('goals', demoGoals);
    },

    getAll() {
        return this.goals;
    },

    addGoal(goal) {
        const newGoal = {
            id: String(Date.now()),
            titulo: goal.titulo.trim(),
            valorAlvo: parseFloat(goal.valorAlvo),
            valorAtual: parseFloat(goal.valorAtual)
        };
        this.goals.push(newGoal);
        Storage.save('goals', this.goals);
        return newGoal;
    },

    editGoal(id, updatedFields) {
        this.goals = this.goals.map(g => {
            if (g.id === id) {
                return {
                    ...g,
                    titulo: updatedFields.titulo.trim(),
                    valorAlvo: parseFloat(updatedFields.valorAlvo),
                    valorAtual: parseFloat(updatedFields.valorAtual)
                };
            }
            return g;
        });
        Storage.save('goals', this.goals);
    },

    deleteGoal(id) {
        this.goals = this.goals.filter(g => g.id !== id);
        Storage.save('goals', this.goals);
    },

    getMainGoal() {
        // Retorna a meta com maior valor alvo como principal para o card do dashboard
        if (this.goals.length === 0) return null;
        return [...this.goals].sort((a, b) => b.valorAlvo - a.valorAlvo)[0];
    }
};

export default Goals;
