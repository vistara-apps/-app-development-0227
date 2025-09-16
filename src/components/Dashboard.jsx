import React from 'react';
import { Coins, Award, TrendingUp, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ user }) => {
  const stats = [
    {
      label: 'EcoCoins',
      value: user.ecoCoinsBalance,
      icon: Coins,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      label: 'Total Items',
      value: user.recyclingHistory.reduce((acc, log) => acc + log.quantity, 0),
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Badges Earned',
      value: user.badges.length,
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  const recentActivities = user.recyclingHistory.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-6"
      >
        <div className="w-16 h-16 eco-gradient rounded-full mx-auto mb-4 flex items-center justify-center">
          <Leaf className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Welcome back!</h2>
        <p className="text-text-secondary">Keep making a difference, one recycle at a time</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-lg p-4 shadow-card text-center"
            >
              <div className={`w-10 h-10 ${stat.bgColor} rounded-full mx-auto mb-2 flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-xl font-bold text-text-primary">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* EcoCoins Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="eco-gradient rounded-lg p-6 text-white relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Your EcoCoins</h3>
            <Coins className="w-6 h-6 coin-glow" />
          </div>
          <div className="text-3xl font-bold mb-2">{user.ecoCoinsBalance}</div>
          <p className="text-green-100">Ready to redeem for rewards!</p>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
      </motion.div>

      {/* Badges Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-surface rounded-lg p-6 shadow-card"
      >
        <h3 className="text-lg font-semibold text-text-primary mb-4">Your Badges</h3>
        <div className="flex flex-wrap gap-2">
          {user.badges.map((badge, index) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
            >
              🏆 {badge}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-surface rounded-lg p-6 shadow-card"
      >
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <motion.div
              key={activity.logId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center justify-between py-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-sm">{activity.itemType === 'Plastic' ? '♻️' : activity.itemType === 'Paper' ? '📄' : '🥃'}</span>
                </div>
                <div>
                  <div className="font-medium text-text-primary">{activity.quantity} {activity.itemType}</div>
                  <div className="text-sm text-text-secondary">
                    {new Date(activity.timestamp).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="text-primary font-semibold">+{activity.pointsEarned}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;