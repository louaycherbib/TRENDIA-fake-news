import React, { useState } from 'react';

const Settings = () => {
    const [settings, setSettings] = useState({
        darkMode: true,
        notifications: true,
        fastLoading: true,
        autoanalyze: false,
        apiKey: 'sk-................................'
    });

    const handleToggle = (key) => {
        setSettings({ ...settings, [key]: !settings[key] });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">Settings</h2>
                    <p className="text-slate-400">Configure application preferences</p>
                </div>
                <button className="bg-trend-accent text-trend-dark font-bold px-6 py-2 rounded-lg hover:bg-trend-accent/90 transition-colors">
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* System Preferences */}
                <div className="card space-y-6">
                    <h3 className="font-semibold text-lg border-b border-slate-700 pb-2">System Preferences</h3>

                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium">Dark Mode</div>
                            <div className="text-sm text-slate-500">Enable dark theme interface</div>
                        </div>
                        <button
                            onClick={() => handleToggle('darkMode')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.darkMode ? 'bg-trend-accent' : 'bg-slate-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${settings.darkMode ? 'left-7' : 'left-1'}`}></div>
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium">Desktop Notifications</div>
                            <div className="text-sm text-slate-500">Alerts on high-risk detection</div>
                        </div>
                        <button
                            onClick={() => handleToggle('notifications')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.notifications ? 'bg-trend-accent' : 'bg-slate-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${settings.notifications ? 'left-7' : 'left-1'}`}></div>
                        </button>
                    </div>
                </div>

                {/* AI Configuration */}
                <div className="card space-y-6">
                    <h3 className="font-semibold text-lg border-b border-slate-700 pb-2">AI Configuration</h3>

                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium text-trend-success">Fast Model Loading</div>
                            <div className="text-sm text-slate-500">Use optimized lightweight models</div>
                        </div>
                        <button
                            onClick={() => handleToggle('fastLoading')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.fastLoading ? 'bg-trend-success' : 'bg-slate-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${settings.fastLoading ? 'left-7' : 'left-1'}`}></div>
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium">Auto-Analyze</div>
                            <div className="text-sm text-slate-500">Analyze new narratives automatically</div>
                        </div>
                        <button
                            onClick={() => handleToggle('autoanalyze')}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.autoanalyze ? 'bg-trend-accent' : 'bg-slate-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${settings.autoanalyze ? 'left-7' : 'left-1'}`}></div>
                        </button>
                    </div>
                </div>

                {/* API Settings */}
                <div className="card md:col-span-2">
                    <h3 className="font-semibold text-lg mb-4">API Configuration</h3>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Backend API Key</label>
                        <input
                            type="password"
                            value={settings.apiKey}
                            readOnly
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-500 cursor-not-allowed"
                        />
                        <p className="text-xs text-slate-600 mt-1">Managed by system administrator</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
