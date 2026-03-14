import { useStore } from '../store';
import FileBrowser from './FileBrowser';
import { Moon, Sun } from 'lucide-react';

export default function Layout({ children }) {
    const theme = useStore((state) => state.theme);
    const toggleTheme = useStore((state) => state.toggleTheme);

    return (
        <div
            className="flex h-screen bg-white dark:bg-[#1e1e1e] text-gray-900 dark:text-[#e0e0e0] overflow-hidden transition-colors duration-200"
            data-testid="editor-layout"
        >
            {/* Sidebar */}
            <div className="w-64 border-r border-gray-200 dark:border-[#333] flex flex-col bg-gray-50 dark:bg-[#1a1a1a]">
                <div className="p-4 border-b border-gray-200 dark:border-[#333] flex items-center justify-between shrink-0">
                    <h2 className="font-semibold text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Files
                    </h2>
                    <button
                        onClick={toggleTheme}
                        data-testid="theme-toggle-button"
                        className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-[#333] transition-colors"
                        aria-label="Toggle Theme"
                        title="Toggle Theme"
                    >
                        {theme === 'light' ? (
                            <Moon className="w-4 h-4 text-gray-600" />
                        ) : (
                            <Sun className="w-4 h-4 text-gray-300" />
                        )}
                    </button>
                </div>

                <FileBrowser />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                {children}
            </div>
        </div>
    );
}
