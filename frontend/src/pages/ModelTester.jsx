import React, { useState, useEffect } from 'react';
import { analyzeText, getModelStatus } from '../services/api';

const ModelTester = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [modelStatus, setModelStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Sample texts
    const sampleFakeNews = "🚀🚀🚀 BREAKING: Bitcoin will hit $1 MILLION by next week! Elon Musk just bought ALL remaining Bitcoin! Don't miss out - invest NOW before it's too late! 100% GUARANTEED RETURNS! 🚀🚀🚀";
    const sampleRealNews = "The Federal Reserve announced today that it will maintain current interest rates. The decision comes after careful analysis of economic indicators including inflation rates and employment data. Market analysts had anticipated this move based on recent economic trends.";

    useEffect(() => {
        loadModelStatus();
    }, []);

    const loadModelStatus = async () => {
        try {
            const status = await getModelStatus();
            setModelStatus(status);
        } catch (err) {
            console.error('Failed to load model status:', err);
        }
    };

    const handleAnalyze = async () => {
        if (!text.trim()) {
            setError('Please enter some text to analyze');
            return;
        }

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const analysisResult = await analyzeText(text);
            setResult(analysisResult);
        } catch (err) {
            setError('Failed to analyze text. Make sure the backend server is running.');
            console.error('Analysis error:', err);
        } finally {
            setLoading(false);
        }
    };

    const getModelStatusColor = (loaded) => {
        return loaded ? 'bg-trend-success' : 'bg-trend-danger';
    };

    const getPredictionColor = (prediction) => {
        if (typeof prediction === 'string') {
            return prediction === 'fake' ? 'text-trend-danger' : 'text-trend-success';
        }
        return prediction === 1 ? 'text-trend-danger' : 'text-trend-success';
    };

    const getPredictionLabel = (prediction) => {
        if (typeof prediction === 'string') {
            return prediction.toUpperCase();
        }
        return prediction === 1 ? 'FAKE' : 'REAL';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold mb-2">AI Model Testing Interface</h2>
                <p className="text-slate-400">Test the ensemble of 5 NLP models for fake news detection</p>
            </div>

            {/* Model Status Card */}
            {modelStatus && (
                <div className="card">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                        Model Status
                        <span className={`w-3 h-3 rounded-full ${modelStatus.loaded_models > 0 ? 'bg-trend-success animate-pulse' : 'bg-trend-danger'}`}></span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="bg-slate-800/50 p-3 rounded-lg">
                            <div className="text-slate-400 text-xs mb-1">Total Models</div>
                            <div className="text-2xl font-bold">{modelStatus.total_models}</div>
                        </div>
                        <div className="bg-slate-800/50 p-3 rounded-lg">
                            <div className="text-slate-400 text-xs mb-1">Loaded</div>
                            <div className="text-2xl font-bold text-trend-success">{modelStatus.loaded_models}</div>
                        </div>
                        <div className="bg-slate-800/50 p-3 rounded-lg">
                            <div className="text-slate-400 text-xs mb-1">Failed</div>
                            <div className="text-2xl font-bold text-trend-danger">{modelStatus.failed_models}</div>
                        </div>
                    </div>

                    {/* Individual Model Status */}
                    <div className="space-y-2">
                        {modelStatus.model_details.map((model, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-slate-800/30 p-3 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${getModelStatusColor(model.loaded)}`}></div>
                                    <div>
                                        <div className="font-medium">{model.name}</div>
                                        <div className="text-xs text-slate-500">Weight: {(model.weight * 100).toFixed(0)}%</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`text-xs font-medium ${model.loaded ? 'text-trend-success' : 'text-trend-danger'}`}>
                                        {model.loaded ? 'LOADED' : 'FAILED'}
                                    </div>
                                    <div className="text-xs text-slate-500">{model.device}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {!modelStatus.ensemble_used && modelStatus.loaded_models === 0 && (
                        <div className="mt-4 p-3 bg-trend-warning/10 border border-trend-warning rounded-lg">
                            <p className="text-trend-warning text-sm">
                                ⚠️ <strong>Mock Mode:</strong> Models are not loaded. The system will return simulated results for demonstration purposes.
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Input Section */}
            <div className="card">
                <h3 className="font-semibold mb-4">Text Analysis</h3>

                {/* Sample Buttons */}
                <div className="flex gap-2 mb-3">
                    <button
                        onClick={() => setText(sampleFakeNews)}
                        className="text-xs bg-trend-danger/20 text-trend-danger hover:bg-trend-danger/30 px-3 py-1.5 rounded transition-colors"
                    >
                        Load Fake News Sample
                    </button>
                    <button
                        onClick={() => setText(sampleRealNews)}
                        className="text-xs bg-trend-success/20 text-trend-success hover:bg-trend-success/30 px-3 py-1.5 rounded transition-colors"
                    >
                        Load Real News Sample
                    </button>
                    <button
                        onClick={() => setText('')}
                        className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded transition-colors"
                    >
                        Clear
                    </button>
                </div>

                {/* Text Input */}
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter text to analyze for fake news detection..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4 text-sm focus:outline-none focus:border-trend-accent min-h-[150px] resize-y"
                />

                {/* Analyze Button */}
                <button
                    onClick={handleAnalyze}
                    disabled={loading || !text.trim()}
                    className="mt-3 w-full bg-trend-accent hover:bg-trend-accent/90 disabled:bg-slate-700 disabled:text-slate-500 text-trend-dark font-semibold py-3 rounded-lg transition-colors"
                >
                    {loading ? 'Analyzing...' : 'Analyze Text'}
                </button>

                {/* Error Message */}
                {error && (
                    <div className="mt-3 p-3 bg-trend-danger/10 border border-trend-danger rounded-lg">
                        <p className="text-trend-danger text-sm">{error}</p>
                    </div>
                )}
            </div>

            {/* Results Section */}
            {result && (
                <div className="space-y-4">
                    {/* Ensemble Result */}
                    <div className="card">
                        <h3 className="font-semibold mb-4">Ensemble Prediction</h3>
                        <div className="bg-slate-800/50 p-6 rounded-lg border-2 border-trend-accent">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <div className="text-slate-400 text-sm mb-1">Final Verdict</div>
                                    <div className={`text-3xl font-bold ${getPredictionColor(result.prediction)}`}>
                                        {getPredictionLabel(result.prediction)}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-slate-400 text-sm mb-1">Fake Probability</div>
                                    <div className="text-3xl font-bold text-trend-accent">
                                        {(result.fake_probability * 100).toFixed(1)}%
                                    </div>
                                </div>
                            </div>

                            {/* Probability Bar */}
                            <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
                                <div
                                    className="bg-gradient-to-r from-trend-success via-trend-warning to-trend-danger h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${result.fake_probability * 100}%` }}
                                ></div>
                            </div>

                            <div className="flex justify-between text-xs text-slate-500 mt-1">
                                <span>Real (0%)</span>
                                <span>Fake (100%)</span>
                            </div>

                            {!result.ensemble_used && (
                                <div className="mt-4 p-2 bg-trend-warning/10 border border-trend-warning rounded text-xs text-trend-warning">
                                    ⚠️ Mock data - models not loaded
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Individual Model Results */}
                    {result.individual_predictions && result.individual_predictions.length > 0 && (
                        <div className="card">
                            <h3 className="font-semibold mb-4">Individual Model Predictions</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {result.individual_predictions.map((pred, idx) => (
                                    <div key={idx} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="font-medium text-sm">{pred.model}</div>
                                            <div className={`text-xs font-bold px-2 py-1 rounded ${getPredictionColor(pred.prediction)} bg-slate-900`}>
                                                {getPredictionLabel(pred.prediction)}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div>
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-slate-400">Fake</span>
                                                    <span className="text-trend-danger font-medium">
                                                        {(pred.fake_probability * 100).toFixed(1)}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-slate-700 h-1.5 rounded-full">
                                                    <div
                                                        className="bg-trend-danger h-1.5 rounded-full"
                                                        style={{ width: `${pred.fake_probability * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-slate-400">Real</span>
                                                    <span className="text-trend-success font-medium">
                                                        {(pred.real_probability * 100).toFixed(1)}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-slate-700 h-1.5 rounded-full">
                                                    <div
                                                        className="bg-trend-success h-1.5 rounded-full"
                                                        style={{ width: `${pred.real_probability * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ModelTester;
