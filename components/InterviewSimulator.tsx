
import React, { useState, useRef, useEffect } from 'react';
import { createChat } from '../services/geminiService';
import { ChatMessage } from '../types';
import { UserIcon, BotIcon, SendIcon } from './Icons';
import MarkdownRenderer from './MarkdownRenderer';
import { Chat } from '@google/genai';


const InterviewSimulator: React.FC = () => {
  const [role, setRole] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStarted, setIsStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState('');
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleStart = async () => {
    if (!role.trim()) return;
    const systemInstruction = `You are an expert interviewer for a ${role} position. Start an interview with me. Ask me one technical or behavioral question at a time. After I provide my answer, give me concise, constructive feedback on my response, and then ask the next question. Your first message should be a brief introduction and the first question.`;
    
    chatRef.current = createChat(systemInstruction);
    setIsLoading(true);
    setMessages([]);

    try {
        const response = await chatRef.current.sendMessage({ message: "Let's begin." });
        setMessages([{ role: 'model', content: response.text }]);
    } catch (e) {
        console.error(e);
        setMessages([{ role: 'system', content: 'Error starting interview. Please try again.' }]);
    }
    
    setIsStarted(true);
    setIsLoading(false);
  };

  const handleSend = async () => {
    if (!userInput.trim() || !chatRef.current) return;
    
    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    try {
        const response = await chatRef.current.sendMessage({ message: userInput });
        setMessages([...newMessages, { role: 'model', content: response.text }]);
    } catch (e) {
        console.error(e);
        setMessages([...newMessages, { role: 'system', content: 'Sorry, I encountered an error.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <header className="mb-6">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Interview Simulator</h1>
        <p className="mt-2 text-lg text-gray-400">Practice your interview skills with an AI-powered simulation.</p>
      </header>

      {!isStarted ? (
        <div className="flex flex-col items-center justify-center bg-gray-800 p-8 rounded-lg">
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g., Senior Frontend Developer"
            className="w-full max-w-md p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            onClick={handleStart}
            disabled={!role.trim() || isLoading}
            className="mt-4 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-500 transition-colors"
          >
            {isLoading ? "Starting..." : "Start Simulation"}
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-gray-950 border border-gray-700 rounded-lg overflow-hidden">
          <div className="flex-1 p-6 space-y-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'model' && <BotIcon className="w-8 h-8 flex-shrink-0 text-blue-400" />}
                <div className={`p-4 rounded-lg max-w-xl ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-800'}`}>
                  {msg.role === 'system' ? <p className="text-red-400">{msg.content}</p> : <MarkdownRenderer content={msg.content} />}
                </div>
                {msg.role === 'user' && <UserIcon className="w-8 h-8 flex-shrink-0" />}
              </div>
            ))}
             {isLoading && (
                <div className="flex items-start gap-3">
                    <BotIcon className="w-8 h-8 flex-shrink-0 text-blue-400" />
                    <div className="p-4 rounded-lg bg-gray-800 flex items-center">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse [animation-delay:-0.15s] mx-1"></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    </div>
                </div>
             )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            <div className="flex items-center">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                placeholder="Type your answer..."
                className="flex-1 p-3 bg-gray-700 border border-gray-600 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                disabled={isLoading}
              />
              <button onClick={handleSend} disabled={isLoading || !userInput.trim()} className="p-3 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 disabled:bg-gray-500">
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewSimulator;
