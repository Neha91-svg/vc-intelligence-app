const Storage = {
    // Keys
    KEYS: {
        LISTS: 'vs_lists',
        NOTES: 'vs_notes',
        SAVED_SEARCHES: 'vs_saved_searches'
    },

    // Generic get
    get: (key, defaultValue) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from storage', e);
            return defaultValue;
        }
    },

    // Generic set
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error writing to storage', e);
        }
    },

    // Specific helpers
    getLists: () => Storage.get(Storage.KEYS.LISTS, []),
    saveLists: (lists) => Storage.set(Storage.KEYS.LISTS, lists),
    
    getCompanyNotes: (companyId) => {
        const allNotes = Storage.get(Storage.KEYS.NOTES, {});
        return allNotes[companyId] || '';
    },
    
    saveCompanyNote: (companyId, note) => {
        const allNotes = Storage.get(Storage.KEYS.NOTES, {});
        allNotes[companyId] = note;
        Storage.set(Storage.KEYS.NOTES, allNotes);
    },

    getSavedSearches: () => Storage.get(Storage.KEYS.SAVED_SEARCHES, []),
    saveSavedSearches: (searches) => Storage.set(Storage.KEYS.SAVED_SEARCHES, searches)
};