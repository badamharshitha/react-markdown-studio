import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { FileEdit } from 'lucide-react';

export default function Home() {
    const navigate = useNavigate();
    const activeFileId = useStore((state) => state.activeFileId);

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#1a1a1a] p-4 transition-colors duration-200"
            data-testid="home-page"
        >
            <div className="max-w-md w-full text-center space-y-8">
                <div className="mb-8">
                    <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <FileEdit className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="mt-6 text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        Markdown Studio
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        A beautiful, fully-featured client-side markdown editor for your next project.
                    </p>
                </div>

                <button
                    onClick={() => navigate(`/editor/${activeFileId}`)}
                    className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 ease-in-out transform hover:-translate-y-1 w-full sm:w-auto"
                >
                    Open Editor
                </button>
            </div>
        </div>
    );
}
