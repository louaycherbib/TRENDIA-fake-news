import React, { useState, useEffect } from 'react';

const Dashboard = ({ onNavigate }) => {
    // Mock data for prototype
    const narratives = [
        { id: 1, title: "HealthyAI Token Launch", risk: 12, status: "active", posts: 245, last_active: "2m ago" },
        { id: 2, title: "ScamCoin Alert", risk: 94, status: "critical", posts: 1205, last_active: "Just now" },
        { id: 3, title: "VolatileCrypto Pump", risk: 65, status: "warning", posts: 850, last_active: "15m ago" },
        { id: 4, title: "ControversialDAO", risk: 45, status: "active", posts: 320, last_active: "1h ago" },
    ];

    return (
        <div className="space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="card">
                    <div className="text-slate-400 text-sm font-medium">Active Narratives</div>
                    <div className="text-3xl font-bold mt-1">12</div>
                    <div className="text-trend-success text-xs mt-2">↑ 2 new today</div>
                </div>
                <div className="card">
                    <div className="text-slate-400 text-sm font-medium">High Risk Detected</div>
                    <div className="text-3xl font-bold mt-1 text-trend-danger">3</div>
                    <div className="text-trend-danger text-xs mt-2">Requires attention</div>
                </div>
                <div className="card">
                    <div className="text-slate-400 text-sm font-medium">Posts Analyzed</div>
                    <div className="text-3xl font-bold mt-1">14.5k</div>
                    <div className="text-slate-500 text-xs mt-2">Last 24 hours</div>
                </div>
                <div className="card">
                    <div className="text-slate-400 text-sm font-medium">Bot Activity</div>
                    <div className="text-3xl font-bold mt-1 text-trend-warning">28%</div>
                    <div className="text-slate-500 text-xs mt-2">Avg across narratives</div>
                </div>
            </div>

            {/* Main List */}
            <div className="card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold">Live Narrative Monitoring</h2>
                    <div className="flex gap-2">
                        <input type="text" placeholder="Search narratives..." className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-trend-accent" />
                        <button className="bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg text-sm border border-slate-700">Filter</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-700">
                                <th className="pb-3 pl-2">Narrative Name</th>
                                <th className="pb-3">Risk Score</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">Volume</th>
                                <th className="pb-3">Last Activity</th>
                                <th className="pb-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {narratives.map((n) => (
                                <tr key={n.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                    <td className="py-4 pl-2 font-medium">{n.title}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${n.risk > 70 ? 'bg-trend-danger' : n.risk > 40 ? 'bg-trend-warning' : 'bg-trend-success'}`}
                                                    style={{ width: `${n.risk}%` }}
                                                ></div>
                                            </div>
                                            <span className={n.risk > 70 ? 'text-trend-danger' : n.risk > 40 ? 'text-trend-warning' : 'text-trend-success'}>{n.risk}</span>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <span className={`badge ${n.status === 'critical' ? 'bg-red-500/20 text-red-400' : n.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                                            {n.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-slate-300">{n.posts} posts</td>
                                    <td className="py-4 text-slate-400">{n.last_active}</td>
                                    <td className="py-4">
                                        <button
                                            onClick={() => onNavigate(n.id)}
                                            className="text-trend-accent hover:text-white text-xs font-medium border border-trend-accent hover:bg-trend-accent/10 px-3 py-1 rounded transition-colors"
                                        >
                                            Analyze
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
