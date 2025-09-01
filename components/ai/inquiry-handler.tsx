"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  content: string;
  isAI: boolean;
  timestamp: Date;
  category?: string;
  priority?: string;
  actions?: string[];
  followUpQuestions?: string[];
}

export function AIInquiryHandler() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "👋 **Welcome!** I'm your interactive AI assistant. \n\nI'm here to help you with:\n- 🚀 **AI Solutions** and technical discussions\n- 💼 **Project planning** and requirements\n- 🤝 **Business partnerships** and opportunities\n- ⚡ **Development questions** and implementation details\n\n*I can remember our conversation and provide detailed, contextual responses. What interests you most?*",
      isAI: true,
      timestamp: new Date(),
      followUpQuestions: [
        "What AI solutions do you offer?",
        "I have a project idea to discuss",
        "Tell me about your technical stack",
        "How can AI transform my business?"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isAI: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsProcessing(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'conversation',
          data: { 
            messages: messages,
            currentMessage: inputMessage,
            context: 'BasheerFolio portfolio website - interactive conversation'
          }
        })
      });
      
      const result = await response.json();
      if (result.success) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: result.conversation.response,
          isAI: true,
          timestamp: new Date(),
          category: result.conversation.category,
          priority: result.conversation.priority,
          actions: result.conversation.suggestedActions,
          followUpQuestions: result.conversation.followUpQuestions
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I apologize, but I'm experiencing technical difficulties. Please try again or contact me directly.",
        isAI: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQuickReply = (question: string) => {
    setInputMessage(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Assistant
          <Badge variant="secondary" className="text-xs">
            AI Assistant
          </Badge>
        </CardTitle>
        <CardDescription>
          Interactive AI assistant. Ask questions, get help, or discuss your projects!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Messages */}
          <div className="h-96 overflow-y-auto space-y-4 p-4 border rounded-lg bg-muted/20">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isAI ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.isAI
                      ? 'bg-primary/10 border border-primary/20'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {message.isAI ? (
                      <Bot className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                    <span className="text-xs opacity-70">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                    {message.category && (
                      <Badge variant="secondary" className="text-xs">
                        {message.category}
                      </Badge>
                    )}
                    {message.priority && message.priority !== 'low' && (
                      <Badge 
                        variant={message.priority === 'high' ? 'destructive' : 'default'}
                        className="text-xs"
                      >
                        {message.priority}
                      </Badge>
                    )}
                  </div>
                  {message.isAI ? (
                    <div 
                      className="text-sm whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{ 
                        __html: message.content
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\*(.*?)\*/g, '<em>$1</em>')
                          .replace(/`(.*?)`/g, '<code class="bg-muted px-1 rounded text-xs">$1</code>')
                          .replace(/\n/g, '<br />')
                      }} 
                    />
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">
                      {message.content}
                    </p>
                  )}
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {message.actions.map((action, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {action}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {message.followUpQuestions && message.followUpQuestions.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <p className="text-xs text-muted-foreground">Quick replies:</p>
                      <div className="flex flex-wrap gap-2">
                        {message.followUpQuestions.map((question, i) => (
                          <Button
                            key={i}
                            variant="outline"
                            size="sm"
                            className="text-xs h-8"
                            onClick={() => handleQuickReply(question)}
                            disabled={isProcessing}
                          >
                            {question}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <Textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about AI solutions, technical questions, or business inquiries..."
              className="min-h-[60px]"
              disabled={isProcessing}
            />
            <Button
              onClick={sendMessage}
              disabled={isProcessing || !inputMessage.trim()}
              size="lg"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}