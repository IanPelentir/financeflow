const Theme = {
    currentTheme: 'light',

    init() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            this.set(savedTheme);
        } else {
            // Verifica a preferência do sistema
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.set(systemPrefersDark ? 'dark' : 'light');
        }
    },

    toggle() {
        const nextTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.set(nextTheme);
    },

    set(theme) {
        if (theme === 'system') {
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.currentTheme = systemPrefersDark ? 'dark' : 'light';
            localStorage.setItem('theme', 'system');
        } else {
            this.currentTheme = theme;
            localStorage.setItem('theme', theme);
        }
        this.applyTheme();
    },

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        // Atualiza botões no DOM de forma segura (UI gerencia mais detalhes se necessário)
        const event = new CustomEvent('themeChanged', { detail: { theme: this.currentTheme } });
        window.dispatchEvent(event);
    },

    getCurrent() {
        return this.currentTheme;
    }
};

export default Theme;