import { useStore } from '../store';
import { useNavigate, useParams } from 'react-router-dom';
import { FilePlus, FileText } from 'lucide-react';

export default function FileBrowser() {
    const files = useStore((state) => state.files);
    const createFile = useStore((state) => state.createFile);
    const navigate = useNavigate();
    const { fileId } = useParams();

    const handleCreateFile = () => {
        createFile();
        // Getting the latest active file id right after is tricky due to closure/state updates,
        // we get the latest state directly from the store since the action is synchronous.
        const latestActiveId = useStore.getState().activeFileId;
        navigate(`/editor/${latestActiveId}`);
    };

    return (
        <div className="flex flex-col h-full">
            <div className="p-2 border-b border-gray-200 dark:border-[#333]">
                <button
                    onClick={handleCreateFile}
                    data-testid="create-file-button"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <FilePlus className="w-4 h-4" />
                    <span>New File</span>
                </button>
            </div>

            <div
                className="flex-1 overflow-y-auto p-2 space-y-1"
                data-testid="file-browser"
            >
                {Object.values(files).map((file) => {
                    const isActive = fileId === file.id;
                    return (
                        <button
                            key={file.id}
                            onClick={() => navigate(`/editor/${file.id}`)}
                            data-testid={`file-item-${file.id}`}
                            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${isActive
                                    ? 'bg-blue-100 text-blue-700 dark:bg-[#2a2d3e] dark:text-blue-400'
                                    : 'text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-[#333]'
                                }`}
                        >
                            <FileText className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'}`} />
                            <span className="truncate flex-1 text-left">{file.name}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
