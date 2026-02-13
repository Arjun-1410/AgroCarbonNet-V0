
import { Dashboard } from './components/Dashboard';

import { ChatAdvisor } from './components/ChatAdvisor';
import { useFarmStore } from './store/useFarmStore';

import { useTranslation } from './lib/translations';

function App() {
    const { context, setLanguage } = useFarmStore();
    const t = useTranslation();

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
            {/* Navigation Bar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-farm-green rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
                        <span className="font-bold text-gray-800 text-lg hidden md:block">{t.dashboardTitle}</span>
                    </div>

                    <div className="flex gap-2">
                        {(['en', 'te', 'hi'] as const).map((lang) => (
                            <button
                                key={lang}
                                onClick={() => setLanguage(lang)}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${context.language === lang
                                    ? 'bg-farm-green text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {lang === 'en' ? 'English' : lang === 'te' ? 'Telugu' : 'Hindi'}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <main className="pt-6">
                <Dashboard />
            </main>

            <ChatAdvisor />
        </div>
    );
}

export default App;
