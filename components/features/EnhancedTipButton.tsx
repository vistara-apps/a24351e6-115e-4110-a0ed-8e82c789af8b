'use client';

import { useState } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { Zap, Heart, DollarSign, MessageCircle, Gift } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface EnhancedTipButtonProps {
  artistId: string;
  artistName: string;
  onTip?: (artistId: string, amount: number, message?: string) => void;
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  showHistory?: boolean;
}

const presetAmounts = [0.001, 0.005, 0.01, 0.05, 0.1]; // ETH amounts
const quickMessages = [
  'Love your music! 🎵',
  'Keep creating amazing tracks! ✨',
  'You inspire me! 🌟',
  'Amazing work! 🚀',
  'Thank you for the vibes! 🎧'
];

export function EnhancedTipButton({
  artistId,
  artistName,
  onTip,
  variant = 'primary',
  size = 'md',
  showHistory = false
}: EnhancedTipButtonProps) {
  const { context } = useMiniKit();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isTipping, setIsTipping] = useState(false);
  const [tipHistory, setTipHistory] = useState<Array<{
    amount: number;
    message?: string;
    date: string;
  }>>([
    { amount: 0.005, message: 'Love your music!', date: '2024-01-15' },
    { amount: 0.01, date: '2024-01-10' },
    { amount: 0.002, message: 'Keep it up!', date: '2024-01-05' }
  ]);

  const handleTip = async () => {
    if (!selectedAmount && !customAmount) return;

    const amount = selectedAmount || parseFloat(customAmount);
    if (!amount || amount <= 0) return;

    setIsTipping(true);

    try {
      // Here you would integrate with Base wallet for actual transaction
      console.log('Processing tip:', { artistId, amount, message });

      // Add to history
      setTipHistory(prev => [{
        amount,
        message: message || undefined,
        date: new Date().toISOString().split('T')[0]
      }, ...prev.slice(0, 9)]); // Keep last 10 tips

      onTip?.(artistId, amount, message);

      // Reset form
      setSelectedAmount(null);
      setCustomAmount('');
      setMessage('');
      setIsOpen(false);
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setIsTipping(false);
    }
  };

  const formatAmount = (amount: number) => {
    return amount >= 0.01 ? `$${amount.toFixed(2)}` : `${amount} ETH`;
  };

  if (!context?.user) {
    return (
      <Button variant="secondary" size={size} disabled>
        <Zap className="w-4 h-4 mr-2" />
        Connect Wallet to Tip
      </Button>
    );
  }

  return (
    <div className="relative">
      <Button
        variant={variant}
        size={size}
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <Zap className="w-4 h-4 mr-2" />
        Tip Artist
        {tipHistory.length > 0 && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full" />
        )}
      </Button>

      {isOpen && (
        <Card className="absolute top-full right-0 mt-2 w-80 p-4 z-50 shadow-lg">
          <div className="space-y-4">
            {/* Header */}
            <div className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <Gift className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-text-primary">Support {artistName}</h3>
              <p className="text-sm text-text-secondary">Show appreciation with a tip</p>
            </div>

            {/* Preset Amounts */}
            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Quick Tips
              </label>
              <div className="grid grid-cols-3 gap-2">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`p-2 text-sm rounded-lg border transition-colors ${
                      selectedAmount === amount
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {formatAmount(amount)}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount */}
            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Custom Amount
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="number"
                  step="0.001"
                  min="0.001"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  placeholder="0.00"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-text-secondary">
                  ETH
                </span>
              </div>
            </div>

            {/* Quick Messages */}
            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Add a Message (Optional)
              </label>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  {quickMessages.map((msg, index) => (
                    <button
                      key={index}
                      onClick={() => setMessage(msg)}
                      className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                        message === msg
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      {msg}
                    </button>
                  ))}
                </div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a personal message..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>

            {/* Tip History */}
            {showHistory && tipHistory.length > 0 && (
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">
                  Recent Tips
                </label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {tipHistory.slice(0, 3).map((tip, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Heart className="w-3 h-3 text-red-500" />
                        <span className="text-text-secondary">{formatAmount(tip.amount)}</span>
                        {tip.message && (
                          <span className="text-xs text-text-secondary truncate max-w-32">
                            "{tip.message}"
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-text-secondary">{tip.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button
                variant="secondary"
                onClick={() => setIsOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleTip}
                disabled={isTipping || (!selectedAmount && !customAmount)}
                className="flex-1"
              >
                {isTipping ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Send Tip
                  </>
                )}
              </Button>
            </div>

            {/* Amount Preview */}
            {(selectedAmount || customAmount) && (
              <div className="text-center p-3 bg-primary/5 rounded-lg">
                <p className="text-sm text-text-secondary">You're about to tip</p>
                <p className="text-lg font-semibold text-primary">
                  {formatAmount(selectedAmount || parseFloat(customAmount) || 0)}
                </p>
                <p className="text-xs text-text-secondary">
                  ≈ ${(selectedAmount || parseFloat(customAmount) || 0) * 2500}.00 USD
                </p>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

