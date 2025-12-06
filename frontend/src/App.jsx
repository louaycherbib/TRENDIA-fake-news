import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import NarrativeAnalysis from './pages/NarrativeAnalysis';
import ModelTester from './pages/ModelTester';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';

function App() {
    const [currentPage, setCurrentPage] = useState('tester');
    const [selectedNarrativeId, setSelectedNarrativeId] = useState(null);

    const navigateToNarrative = (id) => {
        setSelectedNarrativeId(id);
        setCurrentPage('analysis');
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-trend-card border-b border-slate-700 p-4 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('dashboard')}>
                    <div className="w-8 h-8 bg-trend-accent rounded-lg flex items-center justify-center text-trend-dark font-bold">T</div>
                    <h1 className="text-xl font-bold tracking-tight">TrendAI <span className="text-slate-400 font-normal text-sm">| Market Manipulation Detector</span></h1>
                </div>
                <nav className="flex gap-6 text-sm font-medium text-slate-300">
                    <button onClick={() => setCurrentPage('dashboard')} className={`hover:text-white ${currentPage === 'dashboard' ? 'text-trend-accent' : ''}`}>Dashboard</button>
                    <button onClick={() => setCurrentPage('tester')} className={`hover:text-white ${currentPage === 'tester' ? 'text-trend-accent' : ''}`}>Live Analysis</button>
                    <button onClick={() => setCurrentPage('alerts')} className={`hover:text-white ${currentPage === 'alerts' ? 'text-trend-accent' : ''}`}>
                        Alerts <span className="bg-trend-danger text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">3</span>
                    </button>
                    <button onClick={() => setCurrentPage('settings')} className={`hover:text-white ${currentPage === 'settings' ? 'text-trend-accent' : ''}`}>Settings</button>
                </nav>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
                {currentPage === 'dashboard' && <Dashboard onNavigate={navigateToNarrative} />}
                {currentPage === 'analysis' && <NarrativeAnalysis id={selectedNarrativeId} onBack={() => setCurrentPage('dashboard')} />}
                {currentPage === 'tester' && <ModelTester />}
                {currentPage === 'alerts' && <Alerts />}
                {currentPage === 'settings' && <Settings />}
            </main>
        </div>
    );
}

export default App;
