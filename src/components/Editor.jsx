export default function Editor({ fileId, content, onChange, editorRef }) {
    return (
        <textarea
            ref={editorRef}
            value={content}
            onChange={onChange}
            data-testid="markdown-editor"
            placeholder="Start typing your markdown..."
            className="w-full h-full p-6 resize-none outline-none bg-transparent text-gray-800 dark:text-[#d4d4d4] font-mono text-sm sm:text-base leading-relaxed"
            spellCheck="false"
        />
    );
}
