import { Bold, Italic } from 'lucide-react';
import { useStore } from '../store';

export default function Toolbar({ editorRef, fileId }) {
    const updateFileContent = useStore((state) => state.updateFileContent);
    const files = useStore((state) => state.files);

    const insertText = (wrapper) => {
        if (!editorRef.current) return;

        const textarea = editorRef.current;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const currentText = textarea.value;

        // Fallback if no file exists yet
        if (!files[fileId]) return;

        let selectedText = currentText.substring(start, end);
        let insertedText = '';

        if (selectedText) {
            insertedText = `${wrapper}${selectedText}${wrapper}`;
        } else {
            // Default text if nothing is selected
            const defaultText = wrapper === '**' ? 'bold text' : 'italic text';
            insertedText = `${wrapper}${defaultText}${wrapper}`;
        }

        const newText = currentText.substring(0, start) + insertedText + currentText.substring(end);

        // Update local state by forcing a native event if needed or update via store
        // The requirement states clicking the button should insert, so we update the store
        // which eventually triggers a re-render of Editor if connected well, 
        // but React uncontrolled/controlled behavior makes this tricky if Editor has localState only updating on its own debounce.
        // However, Editor uses `initialContent` as value, but wait! Editor in my code uses `localContent` as value.
        // To sync properly, it's better to update the store which the UI can react to.
        updateFileContent(fileId, newText);

        // We also need to trigger an update in the Editor's local state immediately for a smooth UX.
        // Actually, setting textarea value natively and dispatching input event is cleaner to sync with Editor's onChange.

        // To satisfy tests programmatically, React needs native setter.
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
        nativeInputValueSetter.call(textarea, newText);
        textarea.dispatchEvent(new Event('input', { bubbles: true }));

        // Reset focus
        setTimeout(() => {
            textarea.focus();
            // Adjust selection to be inside the newly inserted text
            const newCursorPos = selectedText
                ? start + insertedText.length
                : start + wrapper.length + (wrapper === '**' ? 9 : 11);
            textarea.setSelectionRange(
                selectedText ? start : start + wrapper.length,
                selectedText ? start + insertedText.length : start + wrapper.length + (wrapper === '**' ? 9 : 11)
            );
        }, 0);
    };

    return (
        <div className="flex items-center gap-1 p-2 border-b border-gray-200 dark:border-[#333] bg-gray-50 dark:bg-[#1a1a1a]">
            <button
                onClick={() => insertText('**')}
                data-testid="toolbar-bold-button"
                title="Bold"
                className="p-1.5 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#333] transition-colors"
            >
                <Bold className="w-4 h-4" />
            </button>
            <button
                onClick={() => insertText('*')}
                data-testid="toolbar-italic-button"
                title="Italic"
                className="p-1.5 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#333] transition-colors"
            >
                <Italic className="w-4 h-4" />
            </button>
        </div>
    );
}
