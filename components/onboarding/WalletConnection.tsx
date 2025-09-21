'use client';

import { useState } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { Wallet, Zap, Shield, Coins } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function WalletConnection() {
  const { context, connectWallet } = useMiniKit();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await connectWallet();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const isConnected = !!context?.user;

  return (
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
        <Wallet className="w-8 h-8 text-primary" />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-text-primary">
          Connect Your Base Wallet
        </h3>
        <p className="text-text-secondary max-w-md mx-auto">
          Connect your wallet to unlock tipping, exclusive content, and seamless transactions
          on the Base network.
        </p>
      </div>

      {!isConnected ? (
        <div className="space-y-4">
          <Button
            onClick={handleConnect}
            disabled={isConnecting}
            size="lg"
            className="w-full max-w-xs"
          >
            {isConnecting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Connecting...
              </>
            ) : (
              <>
                <Wallet className="w-5 h-5 mr-2" />
                Connect Wallet
              </>
            )}
          </Button>

          <p className="text-sm text-text-secondary">
            New to Base? We'll help you get set up.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6 text-white" />
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-green-600">Wallet Connected!</h4>
            <p className="text-sm text-text-secondary">
              Connected to: {context.user.displayName || 'Anonymous User'}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
        <Card className="p-4 text-center">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
            <Zap className="w-4 h-4 text-accent" />
          </div>
          <h4 className="font-medium text-sm mb-1">Tip Artists</h4>
          <p className="text-xs text-text-secondary">
            Support your favorite creators directly
          </p>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
            <Coins className="w-4 h-4 text-primary" />
          </div>
          <h4 className="font-medium text-sm mb-1">Exclusive Content</h4>
          <p className="text-xs text-text-secondary">
            Access premium tracks and experiences
          </p>
        </Card>
      </div>

      <div className="text-xs text-text-secondary max-w-sm mx-auto">
        <p>
          Your wallet connection is secure and only used for transactions within TuneSphere.
          We never store your private keys.
        </p>
      </div>
    </div>
  );
}

