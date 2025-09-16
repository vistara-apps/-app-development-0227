import React, { useState } from 'react';
import { Gift, Coins, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockRewards } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Marketplace = ({ user, onRedeemReward }) => {
  const [selectedReward, setSelectedReward] = useState(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { createSession } = usePaymentContext();

  const handleRedeemClick = (reward) => {
    if (reward.costInEcoCoins > user.ecoCoinsBalance) {
      alert('Insufficient EcoCoins!');
      return;
    }
    setSelectedReward(reward);
    setShowPaymentModal(true);
  };

  const handleConfirmRedeem = async () => {
    if (!selectedReward) return;
    
    setIsRedeeming(true);
    
    try {
      // For premium rewards, require payment
      if (selectedReward.costInEcoCoins > 100) {
        await createSession("$0.01");
      }
      
      // Simulate API call
      setTimeout(() => {
        onRedeemReward(selectedReward);
        setIsRedeeming(false);
        setShowPaymentModal(false);
        setSelectedReward(null);
        alert(`Successfully redeemed: ${selectedReward.name}!`);
      }, 1500);
    } catch (error) {
      setIsRedeeming(false);
      alert('Payment failed. Please try again.');
    }
  };

  const categories = [...new Set(mockRewards.map(r => r.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredRewards = activeCategory === 'All' 
    ? mockRewards 
    : mockRewards.filter(r => r.category === activeCategory);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-6"
      >
        <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Gift className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Reward Marketplace</h2>
        <p className="text-text-secondary">Redeem your EcoCoins for amazing rewards</p>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg p-4 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm opacity-90">Available Balance</div>
            <div className="text-2xl font-bold">{user.ecoCoinsBalance} EcoCoins</div>
          </div>
          <Coins className="w-8 h-8 coin-glow" />
        </div>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-2 overflow-x-auto pb-2"
      >
        {['All', ...categories].map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 ${
              activeCategory === category
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRewards.map((reward, index) => {
          const canAfford = user.ecoCoinsBalance >= reward.costInEcoCoins;
          return (
            <motion.div
              key={reward.rewardId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`bg-surface rounded-lg p-4 shadow-card border-2 transition-all duration-150 ${
                canAfford ? 'border-transparent hover:border-primary' : 'border-gray-200 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{reward.partnerLogo}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary">{reward.name}</h3>
                  <p className="text-sm text-text-secondary mb-2">{reward.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Coins className="w-4 h-4" />
                      <span className="font-semibold">{reward.costInEcoCoins}</span>
                    </div>
                    <button
                      onClick={() => handleRedeemClick(reward)}
                      disabled={!canAfford}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                        canAfford
                          ? 'bg-primary text-white hover:bg-primary/90'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Redeem' : 'Insufficient Coins'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface rounded-lg p-6 max-w-sm w-full"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">{selectedReward.partnerLogo}</div>
                <h3 className="text-lg font-semibold text-text-primary">{selectedReward.name}</h3>
                <p className="text-text-secondary text-sm mt-1">{selectedReward.description}</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span>Cost</span>
                  <span className="font-semibold">{selectedReward.costInEcoCoins} EcoCoins</span>
                </div>
                {selectedReward.costInEcoCoins > 100 && (
                  <div className="flex justify-between py-2 border-b">
                    <span>Processing Fee</span>
                    <span className="font-semibold">$0.01</span>
                  </div>
                )}
                <div className="flex justify-between py-2 font-semibold">
                  <span>Remaining Balance</span>
                  <span>{user.ecoCoinsBalance - selectedReward.costInEcoCoins} EcoCoins</span>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmRedeem}
                  disabled={isRedeeming}
                  className="flex-1 py-3 eco-gradient text-white rounded-lg font-medium disabled:opacity-50 transition-all duration-150"
                >
                  {isRedeeming ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    'Confirm Redeem'
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Marketplace;