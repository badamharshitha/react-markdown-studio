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
    const activeFileContent = files[fileId]?.content ?? '';
    const [wordCount, setWordCount] = useState(0);

    // Reference to the textarea for toolbar manipulations
    const editorRef = useRef(null);

    useEffect(() => {
        if (files[fileId]) {
            setActiveFileId(fileId);
        } else {
            navigate('/');
        }
    }, [fileId, files, setActiveFileId, navigate]);

    // Update word count
    useEffect(() => {
        const text = activeFileContent.trim();
        if (!text) {
            setWordCount(0);
        } else {
            setWordCount(text.split(/\s+/).length);
        }
    }, [activeFileContent]);

    if (!files[fileId]) {
        return null; // or a loading state / 404
    }

    return (
        <div className="flex flex-col h-full bg-white dark:bg-[#1e1e1e]">
            <Toolbar editorRef={editorRef} fileId={fileId} />

            <div className="flex-1 flex flex-col md:flex-row overflow-hidden border-t border-gray-200 dark:border-[#333]">
                {/* Editor Pane */}
                <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-200 dark:border-[#333] overflow-hidden">
                    <Editor fileId={fileId} initialContent={activeFileContent} editorRef={editorRef} />
                </div>

                {/* Preview Pane */}
                <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-[#1a1a1a]">
                    <Preview content={activeFileContent} />
                </div>
            </div>

            <StatusBar wordCount={wordCount} />
        </div>
    );
}
