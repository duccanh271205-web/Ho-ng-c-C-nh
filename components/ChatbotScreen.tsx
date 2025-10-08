import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChevronLeftIcon } from './icons';

interface ChatbotScreenProps {
  onBack: () => void;
}

interface Message {
    text: string;
    sender: 'user' | 'bot';
}

const ChatbotScreen: React.FC<ChatbotScreenProps> = ({ onBack }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const initializeChat = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                chatRef.current = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: 'You are a friendly and helpful AI assistant for a nail salon called "Đẹp 247". Your goal is to assist customers with their questions about services, prices, promotions, and booking appointments. Be polite, concise, and professional. Always answer in Vietnamese.',
                    },
                });
                 setMessages([{ text: 'Xin chào! Tôi là trợ lý AI của Đẹp 247. Tôi có thể giúp gì cho bạn?', sender: 'bot' }]);
            } catch (error) {
                console.error("Failed to initialize chatbot:", error);
                setMessages([{ text: 'Xin lỗi, đã có lỗi xảy ra khi khởi tạo trợ lý ảo. Vui lòng thử lại sau.', sender: 'bot' }]);
            }
        };
        initializeChat();
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSendMessage = async (e: FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading || !chatRef.current) return;

        const userMessage: Message = { text: inputMessage, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);

        try {
            const response = await chatRef.current.sendMessage({ message: inputMessage });
            const botMessage: Message = { text: response.text, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            const errorMessage: Message = { text: 'Xin lỗi, tôi không thể trả lời câu hỏi của bạn lúc này. Vui lòng thử lại sau.', sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-100">
            <header className="bg-white p-4 border-b border-gray-200 flex items-center sticky top-0 z-10 shadow-sm">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <div className="text-center flex-1">
                    <h1 className="text-lg font-bold text-gray-800">Trợ lý AI</h1>
                    <p className="text-xs text-green-500 font-semibold">● Đang hoạt động</p>
                </div>
                <div className="w-6"></div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                         {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">AI</div>}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${
                            msg.sender === 'user' 
                                ? 'bg-indigo-600 text-white rounded-br-none' 
                                : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                        }`}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">AI</div>
                        <div className="max-w-xs p-3 rounded-2xl bg-white text-gray-800 rounded-bl-none border border-gray-200">
                           <div className="flex items-center space-x-1">
                                <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </main>

            <footer className="p-3 bg-white border-t border-gray-200 sticky bottom-0">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Nhập câu hỏi của bạn..."
                        className="flex-1 w-full px-4 py-2 text-sm bg-gray-100 border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        disabled={isLoading}
                    />
                    <button type="submit" className="p-3 bg-indigo-600 text-white rounded-full disabled:bg-indigo-300 hover:bg-indigo-700 transition-colors" disabled={isLoading || !inputMessage.trim()}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                            <path d="M3.105 2.289a.75.75 0 0 0-.826.95l1.414 4.949a.75.75 0 0 0 .95.544l4.25-1.214a.75.75 0 0 1 .642 1.348l-2.829 2.045a.75.75 0 0 0-.27.675v2.242a.75.75 0 0 0 .93.728l4.948-1.414a.75.75 0 0 0 .544-.95l-1.414-4.949a.75.75 0 0 0-.95-.544l-4.25 1.214a.75.75 0 0 1-.642-1.348l2.829-2.045a.75.75 0 0 0 .27-.675V5.052a.75.75 0 0 0-.93-.728L3.105 2.289Z" />
                        </svg>
                    </button>
                </form>
            </footer>
        </div>
    );
};

export default ChatbotScreen;