import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { X, Send, Sparkles, PhoneCall, ShieldCheck, User, Bot, Loader2 } from 'lucide-react';

interface ChatConciergeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
  onOpenCustomTrip: () => void;
}

export const ChatConciergeDrawer: React.FC<ChatConciergeDrawerProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
  onOpenCustomTrip,
}) => {
  if (!isOpen) return null;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: 'Welcome to Unity Horizon Lanka. I am Asha, your 24/7 private travel concierge. How can I assist you in crafting your dream Sri Lanka getaway today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const presetQuestions = [
    'What packages are available?',
    'Tell me about LGBTQ+ & female safety',
    'Best time of year to visit Sri Lanka?',
    'How do I request wheelchair access?'
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat-concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages
        })
      });

      if (res.ok) {
        const data = await res.json();
        const agentMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: data.reply || 'I am happy to assist you! Feel free to ask any other questions about Sri Lanka.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedAction: data.suggestedAction
        };
        setMessages((prev) => [...prev, agentMsg]);
      } else {
        throw new Error('API error');
      }
    } catch (err) {
      console.warn('Chat API error:', err);
      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: 'At Unity Horizon Lanka, we ensure every tour is 100% safe, inclusive, and tailored. You can also message our team live on WhatsApp anytime!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, agentMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#ffffff] w-full max-w-md h-full flex flex-col shadow-2xl border-l border-[#bdc9c2]/50 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Drawer Header */}
        <div className="bg-[#002117] text-white p-5 flex items-center justify-between border-b border-[#005f48] shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcpIg5IfuOExhviOqkLBk5z7XUOuius00a-2KOHfOQKl_beb5gjtikPiZKiw6KYpTTlmF2rQQ8bSC0MjED6BTvuVS9NtOUqjsidrcueVpvlJve_xbgXFsPoOO3obo5IFLC1F57QzKJ_K2OWqnaHQR-dY2PlBbeEB-S1ZfMVLz0vMhW_QK4b5NvFyHiz0nIyOvuLUICtQIxAO_g8wAuuvSYUfOP3c0tpfRD6QOB3gGNzpXSY2JIXaV9QoAQSlKu0k0fshC9k8psFxbJ"
                alt="Asha Concierge"
                className="w-10 h-10 rounded-full border-2 border-[#79d8b7] object-cover"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#79d8b7] rounded-full border-2 border-[#002117]"></span>
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-white leading-tight">
                Asha — AI Travel Concierge
              </h3>
              <span className="text-[10px] text-[#79d8b7] uppercase tracking-wider font-semibold">
                Unity Horizon Lanka 24/7 Live
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="bg-[#005f48] hover:bg-[#007a5e] text-white p-2 rounded-full border border-[#79d8b7]/30 transition-colors"
            aria-label="Close concierge chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Prompt Chips */}
        <div className="bg-[#e8eff1] p-3 flex gap-2 overflow-x-auto no-scrollbar border-b border-[#bdc9c2]/30 shrink-0">
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="bg-[#ffffff] hover:bg-[#005f48] hover:text-white text-[#005f48] text-xs font-semibold px-3 py-1.5 rounded-full border border-[#bdc9c2]/40 shrink-0 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#f4fafd]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl text-xs font-sans leading-relaxed shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-[#005f48] text-white rounded-br-none'
                    : 'bg-[#ffffff] text-[#161d1f] border border-[#bdc9c2]/40 rounded-bl-none'
                }`}
              >
                {msg.text}

                {msg.suggestedAction && (
                  <div className="mt-2 pt-2 border-t border-[#e2e9ec]">
                    <button
                      onClick={() => {
                        onClose();
                        if (msg.suggestedAction?.type === 'open_booking') onOpenBooking();
                        if (msg.suggestedAction?.type === 'open_custom') onOpenCustomTrip();
                      }}
                      className="bg-[#005f48] text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3 text-[#95f5d2]" />
                      {msg.suggestedAction.label}
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-[#6e7a74] mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#005f48] bg-[#ffffff] p-3 rounded-2xl border border-[#bdc9c2]/40 max-w-[70%]">
              <Loader2 className="w-4 h-4 animate-spin text-[#005f48]" />
              <span>Asha is crafting a response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#ffffff] border-t border-[#bdc9c2]/40 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask Asha anything about Sri Lanka..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-[#f4fafd] border border-[#bdc9c2] rounded-full px-4 py-2.5 text-xs text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
            />
            <button
              type="submit"
              disabled={loading || !inputText.trim()}
              className="bg-[#005f48] hover:bg-[#007a5e] text-white p-2.5 rounded-full disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Direct WhatsApp trigger */}
          <a
            href="https://wa.me/94715562333?text=Hello%20Unity%20Horizon%20Lanka!%20I%20want%20to%20chat%20live%20about%20a%20tour."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-[11px] font-semibold text-[#25D366] hover:underline text-center block flex items-center justify-center gap-1"
          >
            <PhoneCall className="w-3 h-3" /> Or Click to Chat Live on WhatsApp
          </a>
        </div>

      </div>
    </div>
  );
};
