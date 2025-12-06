import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const NarrativeAnalysis = ({ id, onBack }) => {
    // Mock data based on ID
    const data = {
        title: id === 2 ? "ScamCoin Alert" : "HealthyAI Token",
        risk: id === 2 ? 94 : 12,
        bot_percentage: id === 2 ? 82 : 5,
        fake_news_score: id === 2 ? 98 : 2,
        posts: [
            { id: 1, user: "@CryptoKing", content: "🚀 1000X GUARANTEED! BUY NOW BEFORE IT'S TOO LATE! #ScamCoin", is_bot: true, is_fake: true, time: "2m ago" },
            { id: 2, user: "@BotUser123", content: "Best project ever! 🚀🚀🚀", is_bot: true, is_fake: false, time: "3m ago" },
            { id: 3, user: "@InvestWisely", content: "Be careful guys, the liquidity is not locked.", is_bot: false, is_fake: false, time: "5m ago" },
        ]
    };

    const graphData = [
        { time: '00:00', organic: 400, bot: 240 },
        { time: '04:00', organic: 300, bot: 139 },
        { time: '08:00', organic: 200, bot: 980 },
        { time: '12:00', organic: 278, bot: 390 },
        { time: '16:00', organic: 189, bot: 480 },
        { time: '20:00', organic: 239, bot: 380 },
        { time: '23:59', organic: 349, bot: 430 },
    ];

    if (id === 2) {
        // Manipulated data for ScamCoin
        graphData.forEach(d => {
            d.bot = d.bot * 2.5;
            d.organic = d.organic * 0.5;
        });
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="text-slate-400 hover:text-white">← Back</button>
                <h2 className="text-2xl font-bold">{data.title}</h2>
                <span className={`px-3 py-1 rounded text-sm font-bold ${data.risk > 50 ? 'bg-trend-danger text-white' : 'bg-trend-success text-white'}`}>
                    Risk Score: {data.risk}/100
                </span>
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Metrics */}
                <div className="space-y-6">
                    <div className="card">
                        <h3 className="font-semibold mb-4">Manipulation Fingerprint</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-400">Bot Activity</span>
                                    <span className="text-trend-warning">{data.bot_percentage}%</span>
                                </div>
                                <div className="w-full bg-slate-700 h-2 rounded-full">
                                    <div className="bg-trend-warning h-2 rounded-full" style={{ width: `${data.bot_percentage}%` }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-400">Fake News Content</span>
                                    <span className="text-trend-danger">{data.fake_news_score}%</span>
                                </div>
                                <div className="w-full bg-slate-700 h-2 rounded-full">
                                    <div className="bg-trend-danger h-2 rounded-full" style={{ width: `${data.fake_news_score}%` }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-400">Network Cohesion</span>
                                    <span className="text-trend-accent">High (Suspicious)</span>
                                </div>
                                <div className="w-full bg-slate-700 h-2 rounded-full">
                                    <div className="bg-trend-accent h-2 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="font-semibold mb-2">AI Verdict</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Our ensemble models detected <span className="text-trend-danger font-bold">highly coordinated behavior</span>.
                            82% of accounts interacting with this narrative were created in the last 48 hours.
                            The content similarity score is 98%, indicating a copy-paste campaign.
                            <br /><br />
                            <strong>Recommendation:</strong> Avoid investment. Flagged as potential Rug Pull.
                        </p>
                    </div>
                </div>

                {/* Middle Column: Graph */}
                <div className="lg:col-span-2 card flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold">Propagation Graph</h3>
                        <div className="flex gap-2">
                            <button className="text-xs bg-slate-700 px-2 py-1 rounded">24h</button>
                            <button className="text-xs bg-trend-accent text-trend-dark px-2 py-1 rounded">7d</button>
                        </div>
                    </div>
                    <div className="flex-1 bg-slate-900 rounded-lg border border-slate-800 min-h-[300px] p-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={graphData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="organic" stroke="#22c55e" strokeWidth={2} name="Organic Growth" dot={false} />
                                <Line type="monotone" dataKey="bot" stroke="#ef4444" strokeWidth={2} name="Bot Injection" dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bottom: Recent Posts */}
            <div className="card">
                <h3 className="font-semibold mb-4">Live Feed Analysis</h3>
                <div className="space-y-3">
                    {data.posts.map((post) => (
                        <div key={post.id} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-bold text-sm">{post.user}</span>
                                    {post.is_bot && <span className="text-[10px] bg-trend-warning text-black px-1.5 rounded font-bold">BOT</span>}
                                    <span className="text-slate-500 text-xs">{post.time}</span>
                                </div>
                                <p className="text-slate-300 text-sm">{post.content}</p>
                            </div>
                            {post.is_fake && (
                                <div className="text-trend-danger text-xs font-bold border border-trend-danger px-2 py-1 rounded">
                                    FAKE NEWS (99%)
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NarrativeAnalysis;
