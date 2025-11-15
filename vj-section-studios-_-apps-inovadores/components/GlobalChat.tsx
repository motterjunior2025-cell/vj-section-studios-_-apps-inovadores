import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { ChatMessage } from '../types';

const getBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase().trim();

    if (lowerInput.includes('oi') || lowerInput.includes('olá') || lowerInput.includes('ola')) {
        return 'Olá! Como posso te ajudar hoje?';
    }

    if (lowerInput.includes('viralmaker') || lowerInput.includes('viral maker')) {
        return 'O ViralMaker Pro é nossa próxima grande ferramenta para criadores de conteúdo! Ele usa IA para ajudar a criar vídeos virais. O lançamento será em breve!';
    }

    if (lowerInput.includes('serviços') || lowerInput.includes('servicos') || lowerInput.includes('ajuda')) {
        return 'Oferecemos desenvolvimento de apps, web, design UI/UX e consultoria. Para mais detalhes, confira nossa seção de Serviços ou nos envie uma mensagem pelo formulário de contato!';
    }
    
    if (
        lowerInput.includes('página') ||
        lowerInput.includes('pagina') ||
        lowerInput.includes('site') ||
        lowerInput.includes('sobre vocês') ||
        lowerInput.includes('empresa') ||
        lowerInput.includes('vj section')
    ) {
        return 'Esta é a página oficial da VJ SECTION STUDIOS, um estúdio de desenvolvimento de software apaixonado por tecnologia. Nosso objetivo é transformar ideias em aplicativos e sistemas web de alta qualidade. Aqui no site, você pode explorar nossos serviços, conhecer nossa história e ficar por dentro dos nossos projetos, como o aguardado ViralMaker Pro. Fique à vontade para navegar e, se tiver um projeto em mente, use o formulário de contato para falar conosco!';
    }

    if (lowerInput.includes('obrigado') || lowerInput.includes('obg') || lowerInput.includes('vlw')) {
        return 'De nada! Se precisar de mais alguma coisa, é só perguntar.';
    }

    return 'Entendi. Para questões mais específicas ou propostas de projeto, por favor, utilize nosso formulário de contato. Nossa equipe especializada responderá em breve!';
};


const GlobalChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedInput = inputValue.trim();
        if (trimmedInput === '') return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            text: trimmedInput,
            author: 'Você',
            type: 'user',
        };
        setMessages(prev => [...prev, userMessage]);
        
        const botResponseText = getBotResponse(trimmedInput);
        setInputValue('');

        setTimeout(() => {
            const botMessage: ChatMessage = {
                id: Date.now() + 1,
                text: botResponseText,
                author: 'Assistente VJ',
                type: 'bot',
            };
            setMessages(prev => [...prev, botMessage]);
        }, 1200);
    };

    return (
        <>
            <button
                onClick={toggleChat}
                className={`fixed bottom-6 right-6 z-[60] p-4 rounded-full bg-brand-primary text-white shadow-lg transform transition-all duration-300 hover:scale-110 hover:bg-brand-secondary ${isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}
                aria-label="Abrir chat"
            >
                <MessageSquare size={28} />
            </button>

            <div
                className={`fixed bottom-6 right-6 z-[60] w-[calc(100vw-3rem)] max-w-sm h-[70vh] max-h-[600px] bg-white dark:bg-dark-card shadow-2xl rounded-2xl flex flex-col transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16 pointer-events-none'}`}
            >
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-dark-border">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Chat Suporte</h3>
                    <button onClick={toggleChat} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-dark-bg" aria-label="Fechar chat">
                        <X size={20} />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {messages.length === 0 && (
                             <div className="text-center text-sm text-gray-500 dark:text-gray-400 p-4">
                                Olá! Sou o assistente virtual da VJ SECTION. Pergunte-me sobre nossos serviços ou sobre o ViralMaker Pro.
                            </div>
                        )}
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex items-end gap-2 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.type === 'user' ? 'bg-brand-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-dark-bg text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
                                    <p className="text-xs font-semibold mb-1 opacity-70">{msg.author}</p>
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 dark:border-dark-border">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Digite sua mensagem..."
                            className="w-full p-3 bg-gray-100 dark:bg-dark-bg rounded-lg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-brand-primary focus:outline-none"
                        />
                        <button type="submit" className="p-3 bg-brand-primary text-white rounded-full hover:bg-brand-secondary transition-colors" aria-label="Enviar mensagem">
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default GlobalChat;