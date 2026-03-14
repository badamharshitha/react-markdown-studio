import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const LOCAL_STORAGE_KEY = 'markdown-editor-storage';

export const useStore = create(
    persist(
        (set, get) => ({
            files: {
                'welcome.md': { id: 'welcome.md', name: 'welcome.md', content: '# Welcome to Markdown Studio!\n\nThis is a feature-rich, client-side markdown editor.\n\n*   **Bold** your text\n*   *Italicize* anything\n*   View real-time rendering on the right.' },
            },
            activeFileId: 'welcome.md',
            theme: 'light',

            createFile: () => {
                const id = `untitled-${Date.now()}.md`;
                set((state) => ({
                    files: {
                        ...state.files,
                        [id]: { id, name: id, content: '# New Document\n\nStart writing...' }
                    },
                    activeFileId: id,
                }));
            },

            updateFileContent: (fileId, newContent) => {
                set((state) => {
                    if (!state.files[fileId]) return state; // Ensure file exists
                    return {
                        files: {
                            ...state.files,
                            [fileId]: {
                                ...state.files[fileId],
                                content: newContent
                            }
                        }
                    };
                });
            },

            setActiveFileId: (fileId) => {
                set({ activeFileId: fileId });
            },

            toggleTheme: () => {
                set((state) => {
                    const newTheme = state.theme === 'light' ? 'dark' : 'light';
                    if (newTheme === 'dark') {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                    return { theme: newTheme };
                });
            },

            initTheme: () => {
                const { theme } = get();
                if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        }),
        {
            name: LOCAL_STORAGE_KEY,
        }
    )
);

// Expose the store instance for testing/verification
if (typeof window !== 'undefined') {
    window.zustandStore = useStore;

    // Expose the local storage get state function
    window.getLocalStorageState = () => {
        try {
            const storedItem = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (!storedItem) return null;
            // return the actual state payload inside the persist structure.
            return JSON.parse(storedItem).state;
        } catch (e) {
            console.error("Failed to parse local storage state", e);
            return null;
        }
    };
}
