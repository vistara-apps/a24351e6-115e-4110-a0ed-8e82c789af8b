'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  History,
  Heart,
  MessageCircle,
  TrendingUp,
  Calendar,
  Filter,
  Download
} from 'lucide-react';

interface TipRecord {
  id: string;
  artistId: string;
  artistName: string;
  amount: number;
  message?: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

// Mock tipping history data
const mockTipHistory: TipRecord[] = [
  {
    id: '1',
    artistId: '1',
    artistName: 'Cosmic Vibes',
    amount: 0.005,
    message: 'Love your latest track! 🎵',
    timestamp: '2024-01-15T10:30:00Z',
    status: 'completed'
  },
  {
    id: '2',
    artistId: '2',
    artistName: 'Neon Dreams',
    amount: 0.01,
    message: 'Keep creating amazing music! ✨',
    timestamp: '2024-01-14T15:45:00Z',
    status: 'completed'
  },
  {
    id: '3',
    artistId: '1',
    artistName: 'Cosmic Vibes',
    amount: 0.002,
    timestamp: '2024-01-12T09:20:00Z',
    status: 'completed'
  },
  {
    id: '4',
    artistId: '3',
    artistName: 'Echo Chamber',
    amount: 0.05,
    message: 'You inspire me every day! 🌟',
    timestamp: '2024-01-10T18:15:00Z',
    status: 'completed'
  },
  {
    id: '5',
    artistId: '2',
    artistName: 'Neon Dreams',
    amount: 0.001,
    timestamp: '2024-01-08T12:00:00Z',
    status: 'completed'
  }
];

interface TippingHistoryProps {
  userId?: string;
  limit?: number;
  showFilters?: boolean;
}

export function TippingHistory({
  userId,
  limit = 10,
  showFilters = true
}: TippingHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending' | 'failed'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'artist'>('date');
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredTips = mockTipHistory
    .filter(tip => filter === 'all' || tip.status === filter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        case 'amount':
          return b.amount - a.amount;
        case 'artist':
          return a.artistName.localeCompare(b.artistName);
        default:
          return 0;
      }
    });

  const displayedTips = isExpanded ? filteredTips : filteredTips.slice(0, limit);
  const totalTipped = filteredTips.reduce((sum, tip) => sum + tip.amount, 0);

  const formatAmount = (amount: number) => {
    return amount >= 0.01 ? `$${amount.toFixed(2)}` : `${amount} ETH`;
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'failed':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Tipping History</h3>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">
            {filteredTips.length}
          </p>
          <p className="text-sm text-text-secondary">Total Tips</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-accent">
            {formatAmount(totalTipped)}
          </p>
          <p className="text-sm text-text-secondary">Total Amount</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">
            ${(totalTipped * 2500).toFixed(2)}
          </p>
          <p className="text-sm text-text-secondary">Est. Value</p>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-text-secondary" />
            <span className="text-sm font-medium text-text-primary">Filter:</span>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="all">All Tips</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="artist">Sort by Artist</option>
          </select>
        </div>
      )}

      {/* Tips List */}
      <div className="space-y-3">
        {displayedTips.length === 0 ? (
          <div className="text-center py-8">
            <Heart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-text-secondary">No tips found</p>
            <p className="text-sm text-text-secondary mt-1">
              Start supporting your favorite artists!
            </p>
          </div>
        ) : (
          displayedTips.map((tip) => (
            <div key={tip.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-text-primary">{tip.artistName}</p>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusColor(tip.status)}`}>
                      {tip.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(tip.timestamp)}
                    </span>
                    <span className="font-medium text-primary">
                      {formatAmount(tip.amount)}
                    </span>
                  </div>

                  {tip.message && (
                    <div className="flex items-center gap-1 mt-1">
                      <MessageCircle className="w-3 h-3 text-text-secondary" />
                      <p className="text-sm text-text-secondary italic">
                        "{tip.message}"
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right">
                <p className="font-medium text-primary">
                  {formatAmount(tip.amount)}
                </p>
                <p className="text-xs text-text-secondary">
                  ≈ ${(tip.amount * 2500).toFixed(2)} USD
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Show More/Less */}
      {filteredTips.length > limit && (
        <div className="text-center mt-6">
          <Button
            variant="secondary"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Show Less' : `Show ${filteredTips.length - limit} More`}
          </Button>
        </div>
      )}

      {/* Monthly Trend */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-text-primary">Monthly Trend</span>
          </div>
          <span className="text-sm text-green-600 font-medium">+15.3% this month</span>
        </div>
        <p className="text-xs text-text-secondary mt-1">
          You've tipped more this month compared to last month
        </p>
      </div>
    </Card>
  );
}

