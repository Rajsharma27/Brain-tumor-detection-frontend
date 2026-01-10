import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Brain, MessageSquare } from 'lucide-react';
import { apiService } from '../services/api';
import toast from 'react-hot-toast';

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: 'Hello! I\'m your AI medical assistant specializing in brain tumor information. I can help answer questions about brain tumors, symptoms, treatments, and general health information. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}`);
  const messagesEndRef = useRef(null);

  const containerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await apiService.chat(inputMessage.trim(), sessionId);

      const botMessage = {
        type: 'bot',
        content: response.bot_response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to get response. Please try again.');

      const errorMessage = {
        type: 'bot',
        content: 'Sorry, I\'m having trouble responding right now. Please try again later or consult with a healthcare professional for medical advice.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatMessage = (content) => {
    return content
      .split('\n')
      .map((line, index) => (
        <React.Fragment key={index}>
          {line}
          {index < content.split('\n').length - 1 && <br />}
        </React.Fragment>
      ));
  };

  const suggestedQuestions = [
    "What are the symptoms of brain tumors?",
    "What are the different types of brain tumors?",
    "How is a brain tumor diagnosed?",
    "What treatment options are available?",
    "What should I expect from an MRI scan?",
    "How can I prepare for a brain scan?"
  ];

  const handleSuggestedQuestion = (question) => {
    setInputMessage(question);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="hero-content animate-fadeInUp text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6 animate-float shadow-lg shadow-blue-500/50">
              <MessageSquare className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-4 leading-tight" style={{ fontFamily: "'Space Grotesk'" }}>
              <span className="gradient-text">AI Medical</span>
              <br />
              <span className="text-slate-100">Assistant</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Get instant answers to your brain tumor and medical questions from our AI-powered assistant.
              Ask about symptoms, treatments, diagnosis, or general health information.
            </p>
          </div>
        </div>
      </section>

      {/* Chat Interface */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="chat-card card-dark overflow-hidden shadow-2xl shadow-blue-900/30">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600/80 to-purple-600/80 backdrop-blur-xl px-8 py-6 border-b border-blue-500/20">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Bot className="h-6 w-6 text-blue-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk'" }}>AI Medical Assistant</h3>
                  <p className="text-blue-200/70 text-sm">Powered by advanced medical knowledge</p>
                </div>
              </div>
            </div>

            {/* Messages Container */}
            <div className="h-96 overflow-y-auto p-6 space-y-4 chat-container bg-slate-900/50">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeInUp`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl ${message.type === 'user'
                        ? 'message-user rounded-br-none'
                        : 'message-bot rounded-bl-none'
                      }`}
                  >
                    <div className="flex items-start space-x-3">
                      {message.type === 'bot' && (
                        <Bot className="h-5 w-5 mt-0.5 flex-shrink-0 text-blue-400" />
                      )}
                      {message.type === 'user' && (
                        <User className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="text-sm leading-relaxed">
                        {formatMessage(message.content)}
                      </div>
                    </div>
                    <div className={`text-xs mt-2 ${message.type === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex justify-start animate-pulse">
                  <div className="message-bot max-w-[85%] p-4 rounded-2xl rounded-bl-none">
                    <div className="flex items-center space-x-3">
                      <Bot className="h-5 w-5 text-blue-400" />
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-700/50 p-6 bg-slate-800/50 backdrop-blur-sm">
              <div className="flex space-x-4">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about brain tumors, symptoms, treatments..."
                  className="flex-1 px-4 py-3 border border-slate-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-slate-700 text-slate-100"
                  rows={2}
                  disabled={isLoading}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="btn-primary px-6 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 font-medium"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                Press Enter to send • AI responses are for information only • Always consult healthcare professionals
              </p>
            </div>
          </div>

          {/* Suggested Questions */}
          <div className="suggested-questions animate-slideInUp mt-12">
            <h3 className="text-2xl font-black text-slate-100 mb-6" style={{ fontFamily: "'Space Grotesk'" }}>Suggested Questions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestedQuestion(question)}
                  className="p-4 text-left text-sm card-dark text-slate-300 hover:text-slate-100 transition-all duration-300 transform hover:scale-105"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="disclaimer-box animate-fadeInUp mt-12 p-6 card-dark border-amber-700/30 bg-amber-950/30">
            <div className="flex items-start space-x-3">
              <Brain className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-black text-amber-300 mb-2" style={{ fontFamily: "'Space Grotesk'" }}>Medical Disclaimer</p>
                <p className="text-amber-200/80 leading-relaxed">
                  This AI assistant provides general information only and should not replace professional medical advice.
                  Always consult qualified healthcare professionals for medical diagnosis and treatment decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChatbotPage;