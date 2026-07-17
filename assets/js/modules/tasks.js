import Storage from '../services/storage.js';

const Tasks = {
    tasks: [],

    init() {
        this.tasks = Storage.load('tasks');

        // Se estiver vazio, popula com tarefas de demonstração
        if (this.tasks.length === 0) {
            this.seedDemoTasks();
            this.tasks = Storage.load('tasks');
        }
    },

    seedDemoTasks() {
        const demoTasks = [
            {
                id: 'demo-task-1',
                text: 'Pagar fatura do cartão de crédito',
                priority: 'alta',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: 'demo-task-2',
                text: 'Revisar metas da reserva de emergência',
                priority: 'media',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: 'demo-task-3',
                text: 'Declarar investimentos mensais',
                priority: 'baixa',
                completed: true,
                createdAt: new Date().toISOString()
            },
            {
                id: 'demo-task-4',
                text: 'Organizar comprovantes de despesas médicas',
                priority: 'media',
                completed: false,
                createdAt: new Date().toISOString()
            }
        ];
        Storage.save('tasks', demoTasks);
    },

    getAll() {
        // Ordena por completas (não completas primeiro), depois por prioridade (alta > media > baixa)
        const priorityWeight = { alta: 3, media: 2, baixa: 1 };
        
        return [...this.tasks].sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            
            const weightA = priorityWeight[a.priority] || 0;
            const weightB = priorityWeight[b.priority] || 0;
            
            if (weightA !== weightB) {
                return weightB - weightA;
            }
            
            return new Date(b.createdAt) - new Date(a.createdAt);
        });
    },

    addTask(text, priority = 'media') {
        const newTask = {
            id: String(Date.now()),
            text: text.trim(),
            priority,
            completed: false,
            createdAt: new Date().toISOString()
        };
        this.tasks.push(newTask);
        Storage.save('tasks', this.tasks);
        return newTask;
    },

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        Storage.save('tasks', this.tasks);
    },

    toggleComplete(id) {
        this.tasks = this.tasks.map(t => {
            if (t.id === id) {
                return {
                    ...t,
                    completed: !t.completed
                };
            }
            return t;
        });
        Storage.save('tasks', this.tasks);
    },

    getPendingCount() {
        return this.tasks.filter(t => !t.completed).length;
    }
};

export default Tasks;