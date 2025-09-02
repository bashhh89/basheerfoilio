'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp, Brain, Loader2, CheckCircle, XCircle } from 'lucide-react';

interface ThinkingStep {
  id: string;
  title: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  content?: string;
  timestamp: Date;
}

interface AIThinkingBoxProps {
  isVisible: boolean;
  isProcessing: boolean;
  title: string;
  steps: ThinkingStep[];
  onToggle?: () => void;
  className?: string;
}

export function AIThinkingBox({
  isVisible,
  isProcessing,
  title,
  steps,
  onToggle,
  className = ''
}: AIThinkingBoxProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const lastStepRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest step
  useEffect(() => {
    if (lastStepRef.current && isExpanded) {
      lastStepRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [steps, isExpanded]);

  // Auto-expand when processing starts or steps change
  useEffect(() => {
    if (isProcessing || steps.length > 0) {
      setIsExpanded(true);
    }
  }, [isProcessing, steps.length]);

  const getStatusIcon = (status: ThinkingStep['status']) => {
    switch (status) {
      case 'pending':
        return <div className="w-2 h-2 bg-gray-400 rounded-full" />;
      case 'processing':
        return <Loader2 className="w-4 h-4 animate-spin text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: ThinkingStep['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
      case 'processing':
        return 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800 animate-pulse';
      case 'completed':
        return 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800';
      case 'error':
        return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800';
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`bg-white dark:bg-gray-800 border rounded-lg shadow-sm ${className}`}>
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className={`w-5 h-5 ${isProcessing ? 'text-blue-600 animate-pulse' : 'text-gray-500'}`} />
            <span className="font-semibold text-gray-900 dark:text-white">{title}</span>
            {isProcessing && (
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-xs">
                Thinking...
              </span>
            )}
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 p-1"
          >
            {isExpanded ?
              <ChevronUp className="w-4 h-4" /> :
              <ChevronDown className="w-4 h-4" />
            }
          </button>
        </div>
      </div>

      {isExpanded && (
        <div
          ref={contentRef}
          className="p-4 space-y-3 max-h-80 overflow-y-auto"
        >
          {steps.map((step, index) => (
            <div
              key={step.id}
              ref={index === steps.length - 1 ? lastStepRef : null}
              className={`p-3 rounded border ${getStatusColor(step.status)}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {getStatusIcon(step.status)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium">{step.title}</h4>
                    <span className="text-xs text-gray-500">
                      {step.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  {step.content && (
                    <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                      {step.status === 'processing' ? (
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span className="animate-pulse">{step.content}</span>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap">{step.content}</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {steps.length === 0 && isProcessing && (
            <div className="flex items-center justify-center p-8 text-gray-500">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Initializing AI thinking process...
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Hook for managing thinking steps
export function useAIThinking(initialTitle: string = "AI Assistant") {
  const [isThinking, setIsThinking] = useState(false);
  const [steps, setSteps] = useState<ThinkingStep[]>([]);
  const [title, setTitle] = useState(initialTitle);

  const startThinking = (newTitle?: string) => {
    if (newTitle) setTitle(newTitle);
    setIsThinking(true);
    setSteps([]);
  };

  const addStep = (title: string, content?: string, status: ThinkingStep['status'] = 'processing') => {
    const step: ThinkingStep = {
      id: `step-${Date.now()}-${Math.random()}`,
      title,
      content,
      status,
      timestamp: new Date()
    };

    setSteps(prev => [...prev, step]);
    return step.id;
  };

  const updateStep = (stepId: string, updates: Partial<ThinkingStep>) => {
    setSteps(prev =>
      prev.map(step =>
        step.id === stepId
          ? { ...step, ...updates, timestamp: new Date() }
          : step
      )
    );
  };

  const completeStep = (stepId: string, content?: string) => {
    updateStep(stepId, { status: 'completed', content });
  };

  const errorStep = (stepId: string, content?: string) => {
    updateStep(stepId, { status: 'error', content });
  };

  const stopThinking = () => {
    setIsThinking(false);
    // Mark any processing steps as completed
    setSteps(prev =>
      prev.map(step =>
        step.status === 'processing'
          ? { ...step, status: 'completed', timestamp: new Date() }
          : step
      )
    );
  };

  const clearSteps = () => {
    setSteps([]);
  };

  return {
    isThinking,
    steps,
    title,
    startThinking,
    addStep,
    updateStep,
    completeStep,
    errorStep,
    stopThinking,
    clearSteps
  };
}