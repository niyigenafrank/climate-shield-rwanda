import React, { useState, useEffect } from 'react';

// Simple SVG icons to replace lucide-react
const Brain = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path>
  </svg>
);

const TrendingUp = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Shield = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const Activity = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

const Zap = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const AIRiskAnalysisPanel = ({ lang }) => {
  const [riskScore, setRiskScore] = useState(78);
  const [predictions, setPredictions] = useState([
    { type: 'flood', probability: 85, location: 'Rubavu, Nyamasheke, Rusizi' },
    { type: 'landslide', probability: 45, location: 'Northern highlands' },
    { type: 'storm', probability: 72, location: 'Western Province' },
  ]);

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Critical', color: 'red', bg: 'from-red-500/20 to-red-600/20', border: 'red' };
    if (score >= 60) return { level: 'High', color: 'orange', bg: 'from-orange-500/20 to-red-500/20', border: 'orange' };
    if (score >= 40) return { level: 'Moderate', color: 'yellow', bg: 'from-yellow-500/20 to-orange-500/20', border: 'yellow' };
    return { level: 'Low', color: 'emerald', bg: 'from-emerald-500/20 to-cyan-500/20', border: 'emerald' };
  };

  const riskLevel = getRiskLevel(riskScore);

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30 shadow-lg shadow-purple-500/20">
            <Brain className="w-6 h-6 text-purple-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-purple-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Ubushakashatsi bwa AI ku Ibura' : 'AI Risk Analysis'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Igenzura rya vuba' : 'Real-time monitoring'}
          </p>
        </div>
      </div>

      {/* Risk Score Gauge */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-300">
            {lang === 'rw' ? 'Ingano y\'ibura' : 'Risk Score'}
          </span>
          <span className={`text-sm font-bold text-${riskLevel.color}-400`}>
            {riskLevel.level}
          </span>
        </div>
        <div className="relative h-4 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 bg-gradient-to-r from-${riskLevel.color}-500 to-${riskLevel.color}-600 transition-all duration-1000 rounded-full`}
            style={{ width: `${riskScore}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-2xl font-bold text-white">{riskScore}%</span>
          <span className="text-xs text-slate-400">
            {lang === 'rw' ? 'Ibura riraguruka' : 'Risk increasing'}
          </span>
        </div>
      </div>

      {/* Predictions */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-semibold text-slate-300">
            {lang === 'rw' ? 'Ibibazo by\'ibyabaje' : 'Disaster Predictions'}
          </span>
        </div>

        {predictions.map((prediction, index) => (
          <div
            key={index}
            className={`p-3 rounded-xl bg-gradient-to-r ${riskLevel.bg} border border-${riskLevel.border}/30 backdrop-blur-sm transition-all hover:scale-105`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className={`w-4 h-4 text-${riskLevel.color}-400`} />
                <span className="text-sm font-semibold text-white capitalize">
                  {prediction.type}
                </span>
              </div>
              <span className={`text-sm font-bold text-${riskLevel.color}-400`}>
                {prediction.probability}%
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === 'rw' ? 'Ahantu:' : 'Location:'} {prediction.location}
            </p>
          </div>
        ))}
      </div>

      {/* AI Insight */}
      <div className="mt-5 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-white mb-1">
              {lang === 'rw' ? 'Ubumenyi bw\'AI' : 'AI Insight'}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === 'rw' 
                ? 'Ubushakashatsi bwa AI bwabonye ibura rirenga ry\'umwuzure mu bice by\'ubutaka buhebuje bw\'akarere ka Rubavu, Nyamasheke na Rusizi.'
                : 'AI model has detected high probability of flooding in low-lying areas of Rubavu, Nyamasheke and Rusizi.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-4">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-semibold text-slate-300">
            {lang === 'rw' ? 'Ibikorwa by\'ubuziranenge' : 'Recommendations'}
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Activity className="w-3 h-3 text-emerald-400" />
            <span>
              {lang === 'rw' ? 'Kwerekeza mu bice by\'ubutaka buhebuje' : 'Move to higher ground immediately'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Activity className="w-3 h-3 text-emerald-400" />
            <span>
              {lang === 'rw' ? 'Kugerageza kubona aho umwuzure ugaragara' : 'Monitor flood levels closely'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Activity className="w-3 h-3 text-emerald-400" />
            <span>
              {lang === 'rw' ? 'Kubikira ibintu by\'ingenzi' : 'Prepare emergency supplies'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRiskAnalysisPanel;
