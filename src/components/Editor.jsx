import { useState, useEffect, useCallback } from 'react';
import { useStore } from '../store';

export default function Editor({ fileId, initialContent, editorRef }) {
    const [localContent, setLocalContent] = useState(initialContent);
    const updateFileContent = useStore((state) => state.updateFileContent);
    const activeFileId = useStore((state) => state.activeFileId);

    // Sync initial content when file changes
    useEffect(() => {
        setLocalContent(initialContent);
    }, [fileId, initialContent]);

    // Debounced auto-save
    useEffect(() => {
        if (activeFileId !== fileId) return; // Prevent overwriting if user switched files quickly

        const handler = setTimeout(() => {
            // Only update if it actually changed from what the store has,
            // though the Zustand action also handles it to an extent.
            updateFileContent(fileId, localContent);
        }, 500); // 500ms debounce

        return () => {
            clearTimeout(handler);
        };
    }, [localContent, fileId, updateFileContent, activeFileId]);

    const handleChange = (e) => {
        setLocalContent(e.target.value);
    };

    return (
        <textarea
            ref={editorRef}
            value={localContent}
            onChange={handleChange}
            data-testid="markdown-editor"
            placeholder="Start typing your markdown..."
            className="w-full h-full p-6 resize-none outline-none bg-transparent text-gray-800 dark:text-[#d4d4d4] font-mono text-sm sm:text-base leading-relaxed"
            spellCheck="false"
        />
    );
}
