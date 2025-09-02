'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Calendar, DollarSign } from 'lucide-react';
import Link from 'next/link';

export function HireMeButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 shadow-2xl max-w-sm border border-white/20">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-white font-bold text-lg">Ready to hire Ahmad?</h3>
              <div className="text-white/75 text-sm">Response in &lt;24hrs</div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(false)}
              className="text-white hover:bg-white/20 -mr-2 -mt-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-3">
            <Link href="/contact">
              <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold">
                <DollarSign className="w-4 h-4 mr-2" />
                GET QUOTE
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full border-white text-white hover:bg-white/10"
              onClick={() => window.open('https://ahmad-gado.w5oak9.easypanel.host/', '_blank')}
            >
              🎮 TRY DEMO FIRST
            </Button>
            <Button
              variant="outline"
              className="w-full border-white text-white hover:bg-white/10"
              onClick={() => window.open('https://calendly.com/ahmad-basheer', '_blank')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              BOOK CALL
            </Button>
          </div>

          <div className="mt-4 pt-3 border-t border-white/20 text-center">
            <div className="text-white text-xs opacity-75 mb-1">Currently available</div>
            <div className="flex items-center justify-center gap-1 text-green-400 text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Online now</span>
            </div>
          </div>
        </div>
      ) : (
        <Button
          className="hire-me-glow bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full w-16 h-16 shadow-2xl group"
          onClick={() => setIsExpanded(true)}
        >
          <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </Button>
      )}
    </div>
  );
}