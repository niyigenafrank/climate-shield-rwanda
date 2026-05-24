import React, { useEffect, useState } from 'react';
import { useDashboard } from '../context/DashboardContext';

// Simple SVG icons
const Brain = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path>
  </svg>
);

const ChevronRight = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const AIRiskAnalysisPanelNew = ({ lang }) => {
  const { aiRiskScore, aiRiskAnalysis } = useDashboard();
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    setAnimatedScore(aiRiskScore);
  }, [aiRiskScore]);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">AI Risk Analysis</h3>
      </div>

      {/* Radial Progress Gauge */}
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-slate-700"
            />
            {/* Progress circle */}
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - animatedScore / 100)}`}
              strokeLinecap="round"
              className="text-red-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-red-400">{animatedScore}%</span>
            <span className="text-[10px] text-slate-400">Risk Score</span>
          </div>
        </div>
      </div>

      {/* Analysis Text */}
      <div className="mb-4">
        <p className="text-xs text-slate-300 leading-relaxed">
          Primary Risk: {aiRiskAnalysis.primaryRisk} | Secondary: {aiRiskAnalysis.secondaryRisk}
        </p>
        <p className="text-xs text-slate-400 leading-relaxed mt-1">
          Confidence: {aiRiskAnalysis.confidence}%
        </p>
        <p className="text-xs text-emerald-400 leading-relaxed mt-1 font-medium">
          {aiRiskAnalysis.recommendation}
        </p>
      </div>

      {/* Action Button */}
      <button className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/50 rounded-xl py-2.5 px-4 text-xs font-semibold transition-all flex items-center justify-center gap-2 group">
        View Full Analysis
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default AIRiskAnalysisPanelNew;
