import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import RecycleLogger from './components/RecycleLogger';
import Marketplace from './components/Marketplace';
import Leaderboard from './components/Leaderboard';
import { mockUser } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(mockUser);

  const handleLogRecycle = (logEntry) => {
    setUser(prevUser => ({
      ...prevUser,
      ecoCoinsBalance: prevUser.ecoCoinsBalance + logEntry.pointsEarned,
      recyclingHistory: [logEntry, ...prevUser.recyclingHistory]
    }));
  };

  const handleRedeemReward = (reward) => {
    setUser(prevUser => ({
      ...prevUser,
      ecoCoinsBalance: prevUser.ecoCoinsBalance - reward.costInEcoCoins
    }));
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'recycle':
        return <RecycleLogger onLogRecycle={handleLogRecycle} />;
      case 'marketplace':
        return <Marketplace user={user} onRedeemReward={handleRedeemReward} />;
      case 'leaderboard':
        return <Leaderboard />;
      default:
        return <Dashboard user={user} />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderActiveTab()}
    </AppShell>
  );
}

export default App;