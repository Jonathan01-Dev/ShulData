import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Sparkles, Lightbulb, Book, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

interface ChatBotProps {
  userRole: string;
  userName: string;
}

export function ChatBot({ userRole, userName }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Message d'accueil personnalisé selon le rôle
      const welcomeMessage = getWelcomeMessage(userRole, userName);
      setMessages([{
        id: '1',
        content: welcomeMessage.content,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: welcomeMessage.suggestions
      }]);
    }
  }, [isOpen, userRole, userName]);

  const getWelcomeMessage = (role: string, name: string) => {
    const welcomeMessages = {
      teacher: {
        content: `Bonjour ${name} ! 👋 Je suis votre assistant IA SchulData Togo. Je peux vous aider avec la gestion de vos élèves, l'analyse des performances, et la détection des risques de décrochage.`,
        suggestions: [
          "Analyser les élèves à risque de ma classe",
          "Comment interpréter les alertes IA ?",
          "Conseils pour améliorer l'assiduité",
          "Créer un plan d'intervention personnalisé"
        ]
      },
      student: {
        content: `Salut ${name} ! 😊 Je suis ton assistant IA personnel SchulData Togo. Je peux t'aider avec tes études, te donner des conseils pour améliorer tes notes, et répondre à tes questions sur ton parcours scolaire.`,
        suggestions: [
          "Comment améliorer mes notes en mathématiques ?",
          "Techniques de révision efficaces",
          "Gérer le stress des examens",
          "Planifier mes devoirs de la semaine"
        ]
      },
      parent: {
        content: `Bonjour ${name} ! 👋 Je suis votre assistant IA SchulData Togo pour le suivi scolaire. Je peux vous aider à comprendre les progrès de votre enfant, vous conseiller sur l'accompagnement, et répondre à vos questions.`,
        suggestions: [
          "Comment soutenir mon enfant à la maison ?",
          "Interpréter les notes et alertes",
          "Quand contacter l'école ?",
          "Signes de décrochage scolaire à surveiller"
        ]
      },
      director: {
        content: `Bonjour ${name} ! 👋 Je suis votre assistant IA SchulData Togo pour la gestion d'établissement. Je peux vous aider avec l'analyse des données, la gestion des risques, et l'optimisation des performances de votre école.`,
        suggestions: [
          "Analyser les tendances de décrochage",
          "Identifier les classes vulnérables",
          "Stratégies d'intervention efficaces",
          "Optimiser l'allocation des ressources"
        ]
      },
      ministry: {
        content: `Bonjour ${name} ! 👋 Je suis votre assistant IA SchulData Togo pour l'analyse nationale. Je peux vous aider avec les statistiques genrées, l'identification des zones critiques, et les politiques d'intervention.`,
        suggestions: [
          "Analyser les écarts de genre régionaux",
          "Prioriser les zones d'intervention",
          "Optimiser la distribution des bourses",
          "Évaluer l'efficacité des programmes"
        ]
      }
    };

    return welcomeMessages[role as keyof typeof welcomeMessages] || welcomeMessages.teacher;
  };

  const generateBotResponse = (userMessage: string): { content: string; suggestions?: string[] } => {
    const lowerMessage = userMessage.toLowerCase();

    // Réponses contextuelles selon le rôle et le message
    if (lowerMessage.includes('risque') || lowerMessage.includes('décrochage')) {
      return {
        content: "🎯 **Analyse des risques de décrochage**\n\nLes signaux d'alerte incluent :\n• Absences répétées (>3 par semaine)\n• Chute des notes (-2 points ou plus)\n• Désengagement comportemental\n• Difficultés socio-économiques\n\nRecommandations :\n✅ Intervention précoce\n✅ Suivi personnalisé\n✅ Implication des parents\n✅ Soutien psycho-social",
        suggestions: [
          "Créer un plan d'intervention",
          "Contacter les parents",
          "Ressources de soutien disponibles",
          "Suivi hebdomadaire personnalisé"
        ]
      };
    }

    if (lowerMessage.includes('note') || lowerMessage.includes('améliorer')) {
      return {
        content: "📈 **Stratégies d'amélioration des performances**\n\n**Techniques éprouvées :**\n• Révisions espacées (technique Pomodoro)\n• Groupes d'étude collaboratifs\n• Feedback constructif régulier\n• Objectifs SMART personnalisés\n\n**Suivi recommandé :**\n✅ Évaluations formatives fréquentes\n✅ Célébration des progrès\n✅ Adaptation pédagogique",
        suggestions: [
          "Planning de révision personnalisé",
          "Techniques de mémorisation",
          "Gestion du temps d'étude",
          "Motivation et confiance en soi"
        ]
      };
    }

    if (lowerMessage.includes('parent') || lowerMessage.includes('famille')) {
      return {
        content: "👨‍👩‍👧‍👦 **Implication parentale efficace**\n\n**Bonnes pratiques :**\n• Communication régulière avec l'école\n• Environnement d'étude à la maison\n• Encouragement sans pression\n• Valorisation des efforts\n\n**Signaux d'alerte à surveiller :**\n⚠️ Changement comportemental\n⚠️ Perte d'intérêt pour l'école\n⚠️ Difficultés de concentration",
        suggestions: [
          "Comment créer un espace d'étude ?",
          "Techniques de motivation positive",
          "Quand s'inquiéter ?",
          "Communiquer avec les enseignants"
        ]
      };
    }

    if (lowerMessage.includes('ia') || lowerMessage.includes('intelligence artificielle')) {
      return {
        content: "🤖 **Notre IA SchulData**\n\n**Fonctionnalités :**\n• Prédiction précoce des risques\n• Analyse comportementale\n• Recommandations personnalisées\n• Optimisation des interventions\n\n**Données analysées :**\n📊 Notes et évaluations\n📅 Assiduité et ponctualité\n💬 Interactions sociales\n🎯 Engagement scolaire\n\n*Toutes les données sont anonymisées et sécurisées selon le RGPD.*",
        suggestions: [
          "Comment fonctionne la prédiction ?",
          "Fiabilité des algorithmes",
          "Protection des données",
          "Interpréter les scores IA"
        ]
      };
    }

    // Réponses par défaut selon le rôle
    const defaultResponses = {
      teacher: "En tant qu'enseignant, je peux vous aider avec la gestion de classe, l'évaluation des élèves, et la détection précoce des difficultés. Quelle est votre préoccupation principale ?",
      student: "Je suis là pour t'accompagner dans tes études ! Que veux-tu améliorer ? Tes notes, ton organisation, ou as-tu une question spécifique ?",
      parent: "Je comprends vos inquiétudes concernant la scolarité de votre enfant. Pouvez-vous me parler de la situation actuelle ?",
      director: "En tant que directeur, vous gérez de nombreux défis. Sur quoi souhaitez-vous vous concentrer : analyse des performances, gestion des risques, ou optimisation des ressources ?",
      ministry: "Pour une vision nationale efficace, nous pouvons analyser les tendances, identifier les priorités d'intervention, ou optimiser les politiques éducatives. Quel aspect vous intéresse ?"
    };

    return {
      content: defaultResponses[userRole as keyof typeof defaultResponses] || defaultResponses.teacher,
      suggestions: [
        "Voir des exemples d'utilisation",
        "Fonctionnalités disponibles",
        "Aide et documentation",
        "Contacter le support"
      ]
    };
  };

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simuler le temps de réponse de l'IA
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse.content,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // 1-2 secondes
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90 shadow-lg z-50"
          size="icon"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 w-80 h-96 bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-medium">Assistant IA SchulData</h3>
                <p className="text-xs opacity-90">En ligne</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 h-8 w-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {message.sender === 'bot' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-1' : ''}`}>
                    <div className={`p-3 rounded-lg ${
                      message.sender === 'user' 
                        ? 'bg-[var(--schuldata-primary)] text-white ml-auto' 
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                    </div>
                    
                    {message.suggestions && (
                      <div className="mt-2 space-y-1">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block w-full text-left p-2 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 rounded border border-blue-200 transition-colors"
                          >
                            <Lightbulb className="w-3 h-3 inline mr-1" />
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {message.sender === 'user' && (
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-gray-600" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div ref={messagesEndRef} />
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tapez votre message..."
                className="flex-1"
              />
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isTyping}
                size="icon"
                className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              IA alimentée par l'analyse comportementale SchulData
            </p>
          </div>
        </div>
      )}
    </>
  );
}