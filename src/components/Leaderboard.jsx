import React from 'react';
import { Trophy, Medal, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import { leaderboardData } from '../data/mockData';

const Leaderboard = () => {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="text-text-secondary font-bold">#{rank}</span>;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600';
      default:
        return 'bg-surface';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-6"
      >
        <div className="w-16 h-16 bg-yellow-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Trophy className="w-8 h-8 text-yellow-600" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Leaderboard</h2>
        <p className="text-text-secondary">See how you rank among eco-champions</p>
      </motion.div>

      {/* Top 3 Podium */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center items-end gap-2 mb-6"
      >
        {/* 2nd Place */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gray-200 rounded-full mb-2 flex items-center justify-center text-2xl">
            {leaderboardData[1].avatar}
          </div>
          <div className="bg-gray-300 h-20 w-20 rounded-t-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-white">2</div>
              <div className="text-xs text-white">{leaderboardData[1].points}</div>
            </div>
          </div>
          <div className="text-sm font-medium mt-1">{leaderboardData[1].name}</div>
        </motion.div>

        {/* 1st Place */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-yellow-200 rounded-full mb-2 flex items-center justify-center text-3xl relative">
            {leaderboardData[0].avatar}
            <Crown className="absolute -top-2 -right-1 w-6 h-6 text-yellow-500" />
          </div>
          <div className="bg-gradient-to-t from-yellow-500 to-yellow-400 h-28 w-24 rounded-t-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">1</div>
              <div className="text-xs text-white">{leaderboardData[0].points}</div>
            </div>
          </div>
          <div className="text-sm font-medium mt-1">{leaderboardData[0].name}</div>
        </motion.div>

        {/* 3rd Place */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-amber-200 rounded-full mb-2 flex items-center justify-center text-2xl">
            {leaderboardData[2].avatar}
          </div>
          <div className="bg-amber-500 h-16 w-20 rounded-t-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-white">3</div>
              <div className="text-xs text-white">{leaderboardData[2].points}</div>
            </div>
          </div>
          <div className="text-sm font-medium mt-1">{leaderboardData[2].name}</div>
        </motion.div>
      </motion.div>

      {/* Full Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-surface rounded-lg shadow-card overflow-hidden"
      >
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-text-primary">Global Rankings</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {leaderboardData.map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className={`p-4 flex items-center justify-between ${
                user.isCurrentUser 
                  ? 'bg-primary/5 border-l-4 border-primary' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  {getRankIcon(user.rank)}
                </div>
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">
                  {user.avatar}
                </div>
                <div>
                  <div className={`font-medium ${user.isCurrentUser ? 'text-primary' : 'text-text-primary'}`}>
                    {user.name}
                    {user.isCurrentUser && ' (You)'}
                  </div>
                  <div className="text-sm text-text-secondary">Rank #{user.rank}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-text-primary">{user.points}</div>
                <div className="text-sm text-text-secondary">points</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Achievement Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-surface rounded-lg p-6 shadow-card"
      >
        <h3 className="font-semibold text-text-primary mb-4">Weekly Challenge</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Target: 100 items</span>
            <span className="font-semibold text-primary">15/100</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '15%' }}></div>
          </div>
          <div className="text-sm text-text-secondary">85 items to go for bonus rewards!</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Leaderboard;