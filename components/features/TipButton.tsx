'use client';

import { useState } from 'react';
import { DollarSign, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils';

interface TipButtonProps {
  variant?: 'default' | 'customAmount';
  artistId: string;
  artistName: string;
  onTip?: (artistId: string, amount: number, message?: string) => void;
}

const predefinedAmounts = [0.001, 0.005, 0.01, 0.05, 0.1];

export function TipButton({ 
  variant = 'default', 
  artistId, 
  artistName,
  onTip 
}: TipButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTip = async () => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (!amount || amount <= 0) return;

    setIsProcessing(true);
    try {
      await onTip?.(artistId, amount, message);
      setShowModal(false);
      setSelectedAmount(null);
      setCustomAmount('');
      setMessage('');
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (variant === 'default') {
    return (
      <>
        <Button variant="secondary" onClick={() => setShowModal(true)}>
          <DollarSign className="w-4 h-4" />
          Tip
        </Button>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Tip {artistName}</h3>
                <Button variant="icon" onClick={() => setShowModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-4">
                {/* Predefined Amounts */}
                <div>
                  <label className="block text-sm font-medium mb-2">Quick amounts</label>
                  <div className="grid grid-cols-3 gap-2">
                    {predefinedAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant={selectedAmount === amount ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount('');
                        }}
                      >
                        {formatCurrency(amount)}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <label className="block text-sm font-medium mb-2">Custom amount</label>
                  <input
                    type="number"
                    step="0.001"
                    min="0.001"
                    placeholder="0.001"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2">Message (optional)</label>
                  <textarea
                    placeholder="Say something nice..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={handleTip}
                    disabled={isProcessing || (!selectedAmount && !customAmount)}
                  >
                    {isProcessing ? 'Processing...' : 'Send Tip'}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </>
    );
  }

  return null;
}
