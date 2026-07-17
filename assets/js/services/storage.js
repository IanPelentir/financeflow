const Storage = {
    save(collection, data) {
        try {
            localStorage.setItem(collection, JSON.stringify(data));
        } catch (error) {
            console.error(`Erro ao salvar a coleção [${collection}]:`, error);
        }
    },

    load(collection) {
        try {
            const data = localStorage.getItem(collection);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Erro ao carregar a coleção [${collection}]:`, error);
            return [];
        }
    },

    clear(collection) {
        try {
            localStorage.removeItem(collection);
        } catch (error) {
            console.error(`Erro ao remover a coleção [${collection}]:`, error);
        }
    },

    clearAll() {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Erro ao limpar o localStorage:', error);
        }
    }
};

export default Storage;