import React, { useState, useRef, useEffect } from 'react';
import { useFarmStore } from '../store/useFarmStore';
import { MessageSquare, Send, X, Bot } from 'lucide-react';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
}

export const ChatAdvisor: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hello! I'm your Farm Assistant. Tell me about your farm or ask for advice.", sender: 'bot' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const { context, updateDeepContext, runPrediction } = useFarmStore();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // 1. Parse Context Updates (Regex Magic)
        const lower = userMsg.text.toLowerCase();
        let updated = false;

        if (lower.includes('cotton')) {
            updateDeepContext('crop', { name: 'Cotton' });
            updated = true;
        } else if (lower.includes('paddy') || lower.includes('rice')) {
            updateDeepContext('crop', { name: 'Rice' });
            updated = true;
        }

        if (lower.includes('red soil')) {
            updateDeepContext('soil', { type: 'red' });
            updated = true;
        } else if (lower.includes('black soil')) {
            updateDeepContext('soil', { type: 'black' });
            updated = true;
        }

        if (lower.includes('drip')) {
            updateDeepContext('irrigation', { method: 'drip' });
            updated = true;
        } else if (lower.includes('flood')) {
            updateDeepContext('irrigation', { method: 'flood' });
            updated = true;
        }

        if (updated) runPrediction();

        // 2. Smart Mock Latency
        setTimeout(() => {
            let botText = "I'm still learning. Try asking about pests, water, soil, or carbon credits.";
            const currentCrop = context.crop.name;
            const currentDistrict = context.location.district || "your area";

            // 3. Smart Intent Logic
            if (updated) {
                botText = `I've updated your farm settings to ${currentCrop} for ${context.location.state}. The dashboard is recalculating...`;
            }
            else if (lower.includes('pest') || lower.includes('bug') || lower.includes('disease')) {
                if (currentCrop === 'Cotton') botText = `For Cotton in ${currentDistrict}, be watchful for **Pink Bollworm**. Install Pheromone traps @ 5/acre. If infestation >5%, spray Emamectin Benzoate (5% SG).`;
                else if (currentCrop === 'Rice') botText = `For Rice in ${currentDistrict}, **Stem Borer** is a risk. Monitor for 'Dead Hearts'. Apply Cartap Hydrochloride 4G granules if observed.`;
                else botText = `For ${currentCrop}, scout for aphids and sucking pests. Use Neem Oil (10000 ppm) as a preventive measure.`;
            }
            else if (lower.includes('water') || lower.includes('irrigation')) {
                botText = context.irrigation.method === 'flood'
                    ? `You are using Flood irrigation for ${currentCrop}. Switching to **Drip Irrigation** can save 40% water and increase yield by 15-20%.`
                    : `Excellent! Drip irrigation is the most efficient method for ${currentCrop}. Ensure you flush laterals weekly to prevent clogging.`;

                if (lower.includes('reduce') || lower.includes('save')) {
                    botText += " Also, try mulching with crop residue to reduce evaporation by 30%.";
                }
            }
            else if (lower.includes('carbon') || lower.includes('credit')) {
                const potential = Math.round(context.crop.acreage * 2 * 2000); // Mock calc
                botText = `Your carbon credit potential depends on reducing emissions. Switching to Drip + Organic fertilizer can earn you approx **₹${potential}/season**. Click 'Connect Carbon Buyers' to verify.`;
            }
            else if (lower.includes('plant') || lower.includes('sowing') || lower.includes('time')) {
                const season = "mid-June to early-July (Kharif)";
                if (currentCrop === 'Cotton') botText = `For Cotton in ${context.location.state}, the best planting window is ${season}. Wait for the first monsoon shower.`;
                else if (currentCrop === 'Rice') botText = `For Rice, nursery sowing starts in late May. Transplanting happens 25-30 days later. Ensure standing water for transplanting.`;
                else botText = `For ${currentCrop}, the general sowing window is ${season} with the onset of monsoon.`;
            }
            else if (lower.includes('fertilizer') || lower.includes('nutrient') || lower.includes('urea') || lower.includes('dap')) {
                if (lower.includes('dap')) botText = "DAP contains 18% N and 46% P. Apply it as a basal dose (at planting) only. Do not use it for top dressing.";
                else botText = `For ${currentCrop}, recommended N-P-K is generally 120-60-40 kg/ha. Split Urea Application: 50% basal, 25% vegetative, 25% flowering to reduce leaching.`;
            }
            else if (lower.includes('test') || lower.includes('lab')) {
                botText = `Soil testing is crucial! Connect with your local KVK (Krishi Vigyan Kendra) in ${currentDistrict}. It costs ~₹300 and can save you thousands in fertilizer.`;
            }
            else if (lower.includes('hello') || lower.includes('hi')) {
                botText = "Namaste! I am AgroCarbonNet Assistant. Ask me about 'Planting dates', 'Water saving', or 'Carbon credits'!";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botText, sender: 'bot' }]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 bg-farm-green text-white rounded-full shadow-lg hover:bg-green-700 transition-transform hover:scale-105 z-[999] ${isOpen ? 'hidden' : 'block'}`}
            >
                <MessageSquare className="w-6 h-6" />
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 w-[90vw] md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col transition-all z-[999] origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`} style={{ height: '500px', maxHeight: '80vh' }}>

                {/* Header */}
                <div className="p-4 bg-farm-green text-white rounded-t-2xl flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Bot className="w-5 h-5" />
                        <span className="font-bold">Farm Assistant</span>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="hover:bg-green-700 p-1 rounded">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.sender === 'user' ? 'bg-farm-green text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-gray-200 p-3 rounded-xl rounded-tl-none">
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-3 border-t bg-white rounded-b-2xl">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            className="flex-1 p-2 border border-gray-300 rounded-full px-4 focus:outline-none focus:border-farm-green text-sm"
                            placeholder="Type here..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            className="p-2 bg-farm-green text-white rounded-full hover:bg-green-700 disabled:opacity-50"
                            disabled={!input.trim()}
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
