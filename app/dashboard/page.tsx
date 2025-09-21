'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { PerformanceMetrics } from '@/components/dashboard/PerformanceMetrics';
import { RevenueTracker } from '@/components/dashboard/RevenueTracker';
import { Benchmarking } from '@/components/dashboard/Benchmarking';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  BarChart3,
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  Settings
} from 'lucide-react';

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Artist Dashboard</h1>
            <p className="text-text-secondary mt-1">
              Track your performance and grow your audience
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as typeof selectedPeriod)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>

            <Button variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>

            <Button variant="secondary">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Quick Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Streams</p>
                <p className="text-2xl font-bold text-text-primary">125,430</p>
                <p className="text-xs text-green-600 mt-1">+12.5% vs last period</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Followers</p>
                <p className="text-2xl font-bold text-text-primary">12,450</p>
                <p className="text-xs text-green-600 mt-1">+8.2% vs last period</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Revenue</p>
                <p className="text-2xl font-bold text-text-primary">$2,450.80</p>
                <p className="text-xs text-green-600 mt-1">+15.3% vs last period</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Engagement Rate</p>
                <p className="text-2xl font-bold text-text-primary">8.5%</p>
                <p className="text-xs text-green-600 mt-1">+2.1% vs last period</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="benchmarking">Benchmarking</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="mt-6">
            <PerformanceMetrics period={selectedPeriod} />
          </TabsContent>

          <TabsContent value="revenue" className="mt-6">
            <RevenueTracker period={selectedPeriod} />
          </TabsContent>

          <TabsContent value="benchmarking" className="mt-6">
            <Benchmarking period={selectedPeriod} />
          </TabsContent>
        </Tabs>

        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">New follower milestone reached!</p>
                <p className="text-sm text-text-secondary">12,450 followers - Congrats! 🎉</p>
              </div>
              <span className="text-xs text-text-secondary">2 hours ago</span>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Tip received</p>
                <p className="text-sm text-text-secondary">Anonymous fan tipped 0.005 ETH</p>
              </div>
              <span className="text-xs text-text-secondary">5 hours ago</span>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Stream milestone</p>
                <p className="text-sm text-text-secondary">"Stellar Journey" reached 50K streams</p>
              </div>
              <span className="text-xs text-text-secondary">1 day ago</span>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

