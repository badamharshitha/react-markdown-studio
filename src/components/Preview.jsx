import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function Preview({ content }) {
    return (
        <div
            className="p-6 prose prose-lg dark:prose-invert max-w-none text-[#1a1a1a] dark:text-[#e0e0e0] [&_pre]:!bg-[#1e1e1e] [&_code]:!bg-transparent"
            data-testid="markdown-preview"
        >
            <ReactMarkdown
                components={{
                    code({ node, inline, className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '');
                        return !inline && match ? (
                            <SyntaxHighlighter
                                {...props}
                                style={vscDarkPlus}
                                language={match[1]}
                                PreTag="div"
                                className="rounded-lg shadow-sm !m-0"
                            >
                                {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                        ) : (
                            <code {...props} className="bg-gray-200 dark:bg-gray-800 rounded px-1.5 py-0.5 text-sm font-mono text-pink-500 dark:text-pink-400">
                                {children}
                            </code>
                        );
                    }
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}
