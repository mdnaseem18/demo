'use client';

import { useState, useEffect, useRef } from 'react';
import { chatbotKnowledge } from '../lib/chatbotKnowledge';
import { processUserMessage, sanitizeInput } from '../lib/chatbotEngine';

const STORAGE_KEY_MESSAGES = 'infotak_assistant_msgs_v1';
const STORAGE_KEY_STATE = 'infotak_assistant_state_v1';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Initial welcome message
  const initialMessages = [
    {
      id: 'welcome',
      sender: 'bot',
      text: chatbotKnowledge.welcomeMessage,
      quickReplies: chatbotKnowledge.quickReplies,
      actionButtons: [],
    },
  ];

  const [messages, setMessages] = useState(initialMessages);
  const [engineState, setEngineState] = useState({
    failedAttempts: 0,
    leadFlow: null,
  });

  const messagesEndRef = useRef(null);
  const chatPanelRef = useRef(null);
  const inputRef = useRef(null);

  // 1. Session Storage Persistence (wrapped in try/catch)
  useEffect(() => {
    try {
      const savedMsgs = sessionStorage.getItem(STORAGE_KEY_MESSAGES);
      const savedState = sessionStorage.getItem(STORAGE_KEY_STATE);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
      if (savedState) {
        setEngineState(JSON.parse(savedState));
      }
    } catch (e) {
      // Storage unavailable or disabled
    }
  }, []);

  const saveToStorage = (newMsgs, newState) => {
    try {
      sessionStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(newMsgs));
      sessionStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(newState));
    } catch (e) {
      // Storage quota or privacy mode error
    }
  };

  // 2. Smooth Auto-Scroll
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen, isMinimized]);

  // 3. Focus & Keyboard Trap / Esc Handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen && !isMinimized) {
      window.addEventListener('keydown', handleKeyDown);
      // Auto-focus input on open
      setTimeout(() => inputRef.current?.focus(), 100);
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isMinimized]);

  // 4. Message Dispatcher
  const sendMessage = (textToSend) => {
    const cleanText = sanitizeInput(textToSend);
    if (!cleanText) return;

    const userMsg = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: cleanText,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputText('');
    setIsTyping(true);

    // Subtle typing delay (600ms)
    setTimeout(() => {
      const response = processUserMessage(cleanText, engineState);

      const botMsg = {
        id: `bot_${Date.now()}`,
        sender: 'bot',
        text: response.reply,
        quickReplies: response.quickReplies || [],
        actionButtons: response.actionButtons || [],
      };

      const finalMessages = [...updatedMessages, botMsg];
      setMessages(finalMessages);

      const nextState = {
        failedAttempts: response.resetFailedAttempts ? 0 : (response.failedAttempts !== undefined ? response.failedAttempts : engineState.failedAttempts),
        leadFlow: response.leadFlow !== undefined ? response.leadFlow : engineState.leadFlow,
      };
      setEngineState(nextState);
      saveToStorage(finalMessages, nextState);
      setIsTyping(false);
    }, 600);
  };

  const handleQuickReply = (qrText) => {
    sendMessage(qrText);
  };

  const handleActionButton = (btn) => {
    if (btn.href) {
      if (btn.href.startsWith('mailto:') || btn.href.startsWith('tel:')) {
        window.location.href = btn.href;
      } else {
        window.location.href = btn.href;
      }
      return;
    }

    if (btn.action === 'copy_summary' && btn.copyText) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(btn.copyText);
        setCopiedNotice(true);
        setTimeout(() => setCopiedNotice(false), 2500);
      }
      return;
    }

    if (btn.action === 'consent_yes_demo' || btn.action === 'consent_yes_quote' || btn.action === 'consent_yes_consult') {
      sendMessage("Yes, Proceed");
      return;
    }

    if (btn.action === 'consent_no') {
      sendMessage("No");
      return;
    }

    if (btn.action === 'start_lead_flow_demo') {
      sendMessage("Request a Demo");
      return;
    }

    if (btn.action === 'start_lead_flow_quote') {
      sendMessage("Get a Quote");
      return;
    }

    if (btn.action === 'start_lead_flow_consult') {
      sendMessage("Talk to Our Team");
      return;
    }

    if (btn.action === 'trigger_solution_finder') {
      sendMessage("Find the Right Business Solution");
      return;
    }
  };

  // Restart conversation
  const handleRestart = () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY_MESSAGES);
      sessionStorage.removeItem(STORAGE_KEY_STATE);
    } catch (e) {}

    const resetState = { failedAttempts: 0, leadFlow: null };
    setMessages(initialMessages);
    setEngineState(resetState);
    saveToStorage(initialMessages, resetState);
    setIsMinimized(false);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brand-navy hover:bg-corp-800 text-white shadow-md flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-navy"
          aria-label="Open InfoTak Assistant chat"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          ref={chatPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="InfoTak Assistant"
          className={`fixed z-50 bg-white border border-[#E3E6EA] rounded-lg shadow-lg flex flex-col font-sans transition-all duration-200
            ${isMinimized ? 'bottom-6 right-6 w-72 h-14' : 'bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[380px] h-[580px] max-h-[100dvh] sm:max-h-[580px]'}
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#E3E6EA] rounded-t-lg">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex-shrink-0" />
              <span className="text-sm font-semibold text-corp-900 tracking-tight">
                InfoTak Assistant
              </span>
            </div>

            <div className="flex items-center gap-1 text-corp-500">
              {/* Minimize Button */}
              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 rounded hover:bg-corp-100 hover:text-corp-900 focus:outline-none focus:ring-1 focus:ring-brand-navy"
                aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
              >
                {isMinimized ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13H5v-2h14v2z" />
                  </svg>
                )}
              </button>

              {/* Restart Button */}
              <button
                type="button"
                onClick={handleRestart}
                className="p-1 rounded hover:bg-corp-100 hover:text-corp-900 focus:outline-none focus:ring-1 focus:ring-brand-navy"
                aria-label="Restart conversation"
                title="Restart conversation"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-corp-100 hover:text-corp-900 focus:outline-none focus:ring-1 focus:ring-brand-navy"
                aria-label="Close chat"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Body & Input (hidden when minimized) */}
          {!isMinimized && (
            <>
              {/* Message List */}
              <div
                className="flex-1 overflow-y-auto p-4 space-y-3 text-sm bg-white"
                aria-live="polite"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    {/* Message Bubble: Strictly rendered as plain text (no dangerouslySetInnerHTML) */}
                    <div
                      className={`p-3 rounded-lg max-w-[85%] text-xs sm:text-sm whitespace-pre-wrap leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-brand-navy text-white rounded-br-none'
                          : 'bg-corp-50 border border-[#E3E6EA] text-corp-900 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Action Buttons attached to Bot Message */}
                    {msg.actionButtons && msg.actionButtons.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.actionButtons.map((btn, bIdx) => (
                          <button
                            key={bIdx}
                            type="button"
                            onClick={() => handleActionButton(btn)}
                            className="text-xs font-semibold px-2.5 py-1.5 bg-white hover:bg-corp-50 text-brand-navy border border-[#E3E6EA] rounded transition-colors"
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Quick Replies attached to Bot Message */}
                    {msg.quickReplies && msg.quickReplies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {msg.quickReplies.map((qr, qIdx) => (
                          <button
                            key={qIdx}
                            type="button"
                            onClick={() => handleQuickReply(qr)}
                            className="text-xs font-medium px-2.5 py-1 bg-corp-50 hover:bg-corp-100 text-corp-700 border border-[#E3E6EA] rounded transition-colors"
                          >
                            {qr}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-1.5 p-3 rounded-lg bg-corp-50 border border-[#E3E6EA] text-corp-500 w-16">
                    <span className="w-1.5 h-1.5 rounded-full bg-corp-400 animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-corp-400 animate-pulse delay-100" />
                    <span className="w-1.5 h-1.5 rounded-full bg-corp-400 animate-pulse delay-200" />
                  </div>
                )}

                {/* Copied feedback notice */}
                {copiedNotice && (
                  <div className="text-center text-xs text-emerald-600 bg-emerald-50 border border-emerald-200 py-1 px-2 rounded">
                    Summary copied to clipboard!
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(inputText);
                }}
                className="p-3 border-t border-[#E3E6EA] bg-white flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  maxLength={500}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 text-xs sm:text-sm bg-white border border-[#E3E6EA] rounded text-corp-900 placeholder-corp-400 focus:outline-none focus:ring-1 focus:ring-brand-navy focus:border-brand-navy"
                  aria-label="Type your message"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="px-3.5 py-2 bg-brand-navy hover:bg-corp-800 disabled:bg-corp-200 text-white rounded text-xs font-semibold transition-colors focus:outline-none focus:ring-1 focus:ring-brand-navy"
                  aria-label="Send message"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
