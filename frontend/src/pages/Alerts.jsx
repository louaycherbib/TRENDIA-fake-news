import React, { useState } from 'react';

const Alerts = () => {
    const [alerts, setAlerts] = useState([
        { id: 1, type: 'critical', title: 'Calculated Market Manipulation', message: 'High probability of coordinated bot attack on "ScamCoin" detected.', time: '2 mins ago', read: false },
        { id: 2, type: 'warning', title: 'System Load High', message: 'Model inference latency increased due to high request volume.', time: '15 mins ago', read: false },
        { id: 3, type: 'info', title: 'New Model Available', message: 'RoBERTa-Base has been successfully loaded and normalized.', time: '1 hour ago', read: true },
        { id: 4, type: 'success', title: 'Analysis Complete', message: 'Batch processing for "HealthyAI Token" finished successfully.', time: '2 hours ago', read: true },
    ]);

    const markAsRead = (id) => {
        setAlerts(alerts.map(alert =>
            alert.id === id ? { ...alert, read: true } : alert
        ));
    };

    const markAllRead = () => {
        setAlerts(alerts.map(alert => ({ ...alert, read: true })));
    };

    const deleteAlert = (id) => {
        setAlerts(alerts.filter(alert => alert.id !== id));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'critical': return <span className="text-trend-danger text-xl">⚠️</span>;
            case 'warning': return <span className="text-trend-warning text-xl">⚡</span>;
            case 'success': return <span className="text-trend-success text-xl">✅</span>;
            default: return <span className="text-trend-accent text-xl">ℹ️</span>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">System Alerts</h2>
                    <p className="text-slate-400">Real-time notifications and system updates</p>
                </div>
                <button
                    onClick={markAllRead}
                    className="text-sm text-trend-accent hover:text-white border border-trend-accent hover:bg-trend-accent/10 px-4 py-2 rounded-lg transition-colors"
                >
                    Mark All as Read
                </button>
            </div>

            <div className="space-y-4">
                {alerts.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                        No alerts to display
                    </div>
                ) : (
                    alerts.map(alert => (
                        <div
                            key={alert.id}
                            className={`card flex gap-4 transition-all ${alert.read ? 'opacity-75 bg-slate-800/30' : 'bg-slate-800 border-l-4 border-l-trend-accent'}`}
                        >
                            <div className="mt-1">
                                {getIcon(alert.type)}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className={`font-semibold ${alert.read ? 'text-slate-400' : 'text-white'}`}>
                                        {alert.title}
                                    </h3>
                                    <span className="text-xs text-slate-500">{alert.time}</span>
                                </div>
                                <p className="text-sm text-slate-300 mt-1">{alert.message}</p>
                            </div>
                            <div className="flex flex-col gap-2">
                                {!alert.read && (
                                    <button
                                        onClick={() => markAsRead(alert.id)}
                                        className="text-xs text-trend-accent hover:underline"
                                    >
                                        Read
                                    </button>
                                )}
                                <button
                                    onClick={() => deleteAlert(alert.id)}
                                    className="text-xs text-slate-500 hover:text-trend-danger"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Alerts;
