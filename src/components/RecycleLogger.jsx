import React, { useState } from 'react';
import { Plus, Minus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { recyclingTypes } from '../data/mockData';

const RecycleLogger = ({ onLogRecycle }) => {
  const [selectedType, setSelectedType] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLogging, setIsLogging] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!selectedType) return;
    
    setIsLogging(true);
    
    const pointsEarned = selectedType.pointsPerItem * quantity;
    const logEntry = {
      logId: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      itemType: selectedType.type,
      quantity,
      pointsEarned
    };

    // Simulate API call
    setTimeout(() => {
      onLogRecycle(logEntry);
      setIsLogging(false);
      setShowSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedType(null);
        setQuantity(1);
      }, 2000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-6"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">Log Your Recycle</h2>
        <p className="text-text-secondary">Select what you recycled and earn EcoCoins!</p>
      </motion.div>

      {/* Recycling Type Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface rounded-lg p-6 shadow-card"
      >
        <h3 className="text-lg font-semibold text-text-primary mb-4">What did you recycle?</h3>
        <div className="grid grid-cols-2 gap-3">
          {recyclingTypes.map((type) => (
            <motion.button
              key={type.type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedType(type)}
              className={`p-4 rounded-lg border-2 transition-all duration-150 ${
                selectedType?.type === type.type
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="text-2xl mb-2">{type.emoji}</div>
              <div className="font-semibold text-text-primary">{type.type}</div>
              <div className="text-sm text-primary">{type.pointsPerItem} points/item</div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Quantity Selection */}
      <AnimatePresence>
        {selectedType && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-surface rounded-lg p-6 shadow-card"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">How many items?</h3>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="text-3xl font-bold text-text-primary w-16 text-center">
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full bg-primary hover:bg-primary/90 text-white flex items-center justify-center transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="text-center mt-4">
              <div className="text-lg font-semibold text-primary">
                You'll earn {selectedType.pointsPerItem * quantity} EcoCoins!
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit Button */}
      <AnimatePresence>
        {selectedType && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={handleSubmit}
            disabled={isLogging}
            className="w-full eco-gradient text-white py-4 rounded-lg font-semibold text-lg disabled:opacity-50 transition-all duration-150 hover:shadow-lg"
          >
            {isLogging ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Logging...
              </div>
            ) : showSuccess ? (
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5" />
                Recycled Successfully!
              </div>
            ) : (
              `Log ${quantity} ${selectedType?.type} Item${quantity > 1 ? 's' : ''}`
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="bg-primary text-white p-6 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-4xl mb-2">🎉</div>
                <div className="font-bold">Great job!</div>
                <div>+{selectedType?.pointsPerItem * quantity} EcoCoins earned</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RecycleLogger;