
import React, { useState } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import InterviewSimulator from './components/InterviewSimulator';
import SkillAdvisor from './components/SkillAdvisor';
import GoalTracker from './components/GoalTracker';
import RoleExplorer from './components/RoleExplorer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Resume);

  const renderView = () => {
    switch (currentView) {
      case View.Resume:
        return <ResumeAnalyzer />;
      case View.Interview:
        return <InterviewSimulator />;
      case View.Skills:
        return <SkillAdvisor />;
      case View.Goals:
        return <GoalTracker />;
      case View.Advice:
        return <RoleExplorer />;
      default:
        return <ResumeAnalyzer />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
           {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
