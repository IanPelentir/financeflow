import Finance from './modules/finance.js';
import Tasks from './modules/tasks.js';
import Theme from './modules/theme.js';
import Charts from './modules/chart.js';
import Goals from './modules/goals.js';
import UI from './ui/ui.js';

// Inicializa os módulos de persistência e negócio
Finance.init();
Tasks.init();
Goals.init();
Theme.init();

// Inicializa os gráficos com dados reais/demo do Finance
const initialChartData = {
    monthly: Finance.getMonthlyData(6),
    categories: Finance.getCategoryData()
};
Charts.init(initialChartData);

// Inicializa a UI passando as referências de todos os controladores/módulos
UI.init(Finance, Tasks, Theme, Charts, Goals);

console.log('FinanceFlow inicializado com sucesso de forma modular! 🚀');