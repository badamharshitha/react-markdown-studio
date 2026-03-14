export default function StatusBar({ wordCount }) {
    return (
        <div className="flex items-center justify-between px-4 py-1 flex-none bg-gray-100 dark:bg-[#1a1a1a] border-t border-gray-200 dark:border-[#333] text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-4">
                <span>Markdown Studio</span>
            </div>
            <div className="flex items-center gap-4">
                <span>
                    <span data-testid="word-count-display">{wordCount}</span> words
                </span>
            </div>
        </div>
    );
}
