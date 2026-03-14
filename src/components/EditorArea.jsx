import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import Editor from './Editor';
import Preview from './Preview';
import Toolbar from './Toolbar';
import StatusBar from './StatusBar';

export default function EditorArea() {
    const { fileId } = useParams();
    const navigate = useNavigate();
    const files = useStore((state) => state.files);
    const setActiveFileId = useStore((state) => state.setActiveFileId);
    const updateFileContent = useStore((state) => state.updateFileContent);
    const activeFileId = useStore((state) => state.activeFileId);
    
    // Maintain a local copy of the file content for real-time preview & word count typing
    const [localContent, setLocalContent] = useState('');
    const [wordCount, setWordCount] = useState(0);

    // Reference to the textarea for toolbar manipulations
    const editorRef = useRef(null);

    // Sync content when navigating between files
    useEffect(() => {
        if (files[fileId]) {
            setActiveFileId(fileId);
            setLocalContent(files[fileId].content || '');
        } else {
            navigate('/');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fileId, setActiveFileId, navigate]); // intentionally omit files to avoid overwriting typed content

    // Update word count dynamically on every keystroke
    useEffect(() => {
        const text = localContent.trim();
        if (!text) {
            setWordCount(0);
        } else {
            setWordCount(text.split(/\s+/).length);
        }
    }, [localContent]);

    // Debounced auto-save to store
    useEffect(() => {
        if (activeFileId !== fileId) return;

        const handler = setTimeout(() => {
            updateFileContent(fileId, localContent);
        }, 500); // 500ms debounce

        return () => {
            clearTimeout(handler);
        };
    }, [localContent, fileId, updateFileContent, activeFileId]);

    const handleEditorChange = (e) => {
        setLocalContent(e.target.value);
    };

    if (!files[fileId]) {
        return null; // or a loading state / 404
    }

    return (
        <div className="flex flex-col h-full bg-white dark:bg-[#1e1e1e]">
            <Toolbar editorRef={editorRef} fileId={fileId} />

            <div className="flex-1 flex flex-col md:flex-row overflow-hidden border-t border-gray-200 dark:border-[#333]">
                {/* Editor Pane */}
                <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-200 dark:border-[#333] overflow-hidden">
                    <Editor 
                        fileId={fileId} 
                        content={localContent} 
                        onChange={handleEditorChange} 
                        editorRef={editorRef} 
                    />
                </div>

                {/* Preview Pane */}
                <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-[#1a1a1a]">
                    <Preview content={localContent} />
                </div>
            </div>

            <StatusBar wordCount={wordCount} />
        </div>
    );
}
