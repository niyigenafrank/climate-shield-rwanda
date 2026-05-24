import React, { useState, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Users = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const ChevronRight = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const Check = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const Alert = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const FamilySafetyNetworkWidget = ({ lang }) => {
  const { familyMembers, updateFamilyMemberStatus, addActivityLog } = useDashboard();
  const { speak } = useVoiceNavigation();
  
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  // Listen for voice status updates
  useEffect(() => {
    const handleVoiceStatusUpdate = (event) => {
      const status = event.detail;
      // Update all family members to the new status
      familyMembers.forEach(member => {
        updateFamilyMemberStatus(member.id, status);
      });
      speak(`Updated all family members status to ${status}`);
      addActivityLog({
        type: 'system',
        message: `Family status updated to ${status} via voice command`
      });
    };

    window.addEventListener('voice-status-update', handleVoiceStatusUpdate);
    return () => window.removeEventListener('voice-status-update', handleVoiceStatusUpdate);
  }, [familyMembers, updateFamilyMemberStatus, speak, addActivityLog]);

  const getStatusColor = (status) => {
    const colors = {
      safe: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50',
      danger: 'bg-red-500/20 text-red-400 border-red-500/50',
      help: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
    };
    return colors[status] || colors.safe;
  };

  const getStatusDot = (status) => {
    const colors = {
      safe: 'bg-emerald-500',
      danger: 'bg-red-500',
      help: 'bg-yellow-500'
    };
    return colors[status] || colors.safe;
  };

  const handleMemberClick = (member) => {
    setSelectedMember(member);
    setShowDetailModal(true);
    speak(`${member.name} is ${member.status}`);
  };

  const handleStatusChange = (memberId, newStatus) => {
    updateFamilyMemberStatus(memberId, newStatus);
    speak(`Updated ${selectedMember.name} status to ${newStatus}`);
    addActivityLog({
      type: 'system',
      message: `${selectedMember.name} status updated to ${newStatus}`
    });
  };

  const safeCount = familyMembers?.filter(m => m.status === 'safe').length || 0;
  const dangerCount = familyMembers?.filter(m => m.status === 'danger').length || 0;
  const helpCount = familyMembers?.filter(m => m.status === 'help').length || 0;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">Family Safety Network</h3>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-center">
          <p className="text-lg font-bold text-emerald-400">{safeCount}</p>
          <p className="text-[10px] text-emerald-400/70">Safe</p>
        </div>
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2 text-center">
          <p className="text-lg font-bold text-red-400">{dangerCount}</p>
          <p className="text-[10px] text-red-400/70">Danger</p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2 text-center">
          <p className="text-lg font-bold text-yellow-400">{helpCount}</p>
          <p className="text-[10px] text-yellow-400/70">Help</p>
        </div>
      </div>

      {/* Member List */}
      <div className="space-y-2 mb-4 max-h-32 overflow-y-auto scrollbar-hide">
        {familyMembers?.map((member) => (
          <button
            key={member.id}
            onClick={() => handleMemberClick(member)}
            className="w-full flex items-center gap-3 p-2 rounded-lg bg-slate-900/50 border border-slate-700/50 hover:border-emerald-500/50 transition-all"
            aria-label={`View ${member.name} details, currently ${member.status}`}
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-lg">
                {member.avatar}
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-900 ${getStatusDot(member.status)}`} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-white">{member.name}</p>
              <p className="text-[10px] text-slate-400 capitalize">{member.status}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>
        ))}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedMember && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-detail-title"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-sm">
            <div className="p-4 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h3 id="member-detail-title" className="text-lg font-semibold text-white">
                  {selectedMember.name}
                </h3>
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    setSelectedMember(null);
                  }}
                  className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
                  aria-label="Close member details"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <p className="text-sm text-slate-400 mb-2">Current Status</p>
                <div className="flex gap-2">
                  {['safe', 'danger', 'help'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(selectedMember.id, status)}
                      className={`flex-1 px-3 py-2 rounded-lg border transition-all capitalize ${
                        selectedMember.status === status
                          ? getStatusColor(status)
                          : 'bg-slate-800 border-slate-600 text-slate-400 hover:border-slate-500'
                      }`}
                      aria-label={`Set status to ${status}`}
                      aria-pressed={selectedMember.status === status}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-2">Last Updated</p>
                <p className="text-sm text-white">{new Date().toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FamilySafetyNetworkWidget;
