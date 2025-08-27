import React, { useState } from 'react';
import { ArrowLeft, Send, Search, Filter, Paperclip, Phone, Video, MoreVertical, Star, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface MessagingScreenProps {
  onBack: () => void;
  userRole: string;
}

interface Conversation {
  id: string;
  participant: {
    name: string;
    role: string;
    avatar: string;
    school?: string;
  };
  lastMessage: {
    content: string;
    timestamp: Date;
    sender: 'me' | 'them';
  };
  unreadCount: number;
  isImportant: boolean;
  subject?: string;
}

interface Message {
  id: string;
  content: string;
  sender: 'me' | 'them';
  timestamp: Date;
  type: 'text' | 'file' | 'image';
}

export function MessagingScreen({ onBack, userRole }: MessagingScreenProps) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const conversations: Conversation[] = [
    {
      id: '1',
      participant: {
        name: userRole === 'parent' ? 'Mme Agbeko' : userRole === 'teacher' ? 'Mme Adzogble' : 'M. Agbeko',
        role: userRole === 'parent' ? 'Enseignante Math' : userRole === 'teacher' ? 'Parent' : 'Directeur',
        avatar: 'MA',
        school: 'Lycée de Tokoin'
      },
      lastMessage: {
        content: userRole === 'parent' 
          ? 'Bonjour, je souhaitais faire le point sur les progrès d\'Aminata...'
          : 'Merci pour ce retour. Je vais mettre en place un suivi personnalisé.',
        timestamp: new Date(2025, 0, 21, 14, 30),
        sender: userRole === 'parent' ? 'them' : 'me'
      },
      unreadCount: userRole === 'parent' ? 1 : 0,
      isImportant: true,
              subject: 'Progrès d\'Akossiwa Adzogble'
    },
    {
      id: '2',
      participant: {
        name: userRole === 'teacher' ? 'M. Kouassi' : 'Mme Adzogble',
        role: userRole === 'teacher' ? 'Collègue Français' : 'Enseignante Histoire',
        avatar: 'MK',
        school: 'Lycée de Tokoin'
      },
      lastMessage: {
        content: 'La réunion de coordination est prévue vendredi à 15h en salle des profs.',
        timestamp: new Date(2025, 0, 21, 10, 15),
        sender: 'them'
      },
      unreadCount: 0,
      isImportant: false,
      subject: 'Réunion équipe pédagogique'
    },
    {
      id: '3',
      participant: {
        name: userRole === 'student' ? 'Mme Agbeko' : 'Direction',
        role: userRole === 'student' ? 'Prof Mathématiques' : 'Administration',
        avatar: 'AA',
        school: 'Lycée de Tokoin'
      },
      lastMessage: {
        content: userRole === 'student' 
          ? 'Excellent travail sur le dernier devoir ! Continue comme ça.'
          : 'Merci pour votre rapport sur les élèves à risque.',
        timestamp: new Date(2025, 0, 20, 16, 45),
        sender: 'them'
      },
      unreadCount: userRole === 'student' ? 1 : 0,
      isImportant: false
    }
  ];

  const messages: Record<string, Message[]> = {
    '1': [
      {
        id: '1',
        content: userRole === 'parent' 
          ? 'Bonjour Madame Agbeko, j\'espère que vous allez bien.'
          : 'Bonjour Madame Adzogble, merci pour votre message.',
        sender: userRole === 'parent' ? 'me' : 'them',
        timestamp: new Date(2025, 0, 21, 14, 0),
        type: 'text'
      },
      {
        id: '2',
        content: userRole === 'parent'
          ? 'Je souhaitais faire le point sur les progrès d\'Akossiwa. J\'ai remarqué une amélioration en mathématiques mais je m\'inquiète un peu pour les sciences.'
          : 'Je comprends vos préoccupations. Akossiwa fait effectivement de beaux progrès en mathématiques. Pour les sciences, je propose de mettre en place un soutien.',
        sender: userRole === 'parent' ? 'me' : 'them',
        timestamp: new Date(2025, 0, 21, 14, 15),
        type: 'text'
      },
      {
        id: '3',
        content: userRole === 'parent'
          ? 'Ce serait parfait ! Quand pourrions-nous organiser ce soutien ?'
          : 'Je vais organiser des séances de tutorat le mercredi après-midi. Je vous tiendrai informée des progrès.',
        sender: userRole === 'parent' ? 'them' : 'me',
        timestamp: new Date(2025, 0, 21, 14, 30),
        type: 'text'
      }
    ]
  };

  const filteredConversations = conversations.filter(conv => {
    if (filter !== 'all') {
      if (filter === 'unread' && conv.unreadCount === 0) return false;
      if (filter === 'important' && !conv.isImportant) return false;
    }
    if (searchTerm && !conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !conv.subject?.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    // Simuler l'envoi du message
    alert(`Message envoyé : ${newMessage}`);
    setNewMessage('');
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    }
  };

  return (
    <div className="pb-20 min-h-screen bg-gray-50 flex">
      {/* Conversations List */}
      <div className={`bg-white border-r border-gray-200 ${selectedConversation ? 'hidden md:block md:w-80' : 'w-full'}`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onBack}
              className="p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="font-bold text-gray-900">Messages</h1>
              <p className="text-sm text-gray-600">
                {conversations.filter(c => c.unreadCount > 0).length} non lus
              </p>
            </div>
            <Button size="sm" variant="outline">
              Nouveau
            </Button>
          </div>

          {/* Search and Filter */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Rechercher une conversation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les conversations</SelectItem>
                <SelectItem value="unread">Non lues</SelectItem>
                <SelectItem value="important">Importantes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Conversations */}
        <div className="divide-y divide-gray-100">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedConversation === conversation.id ? 'bg-blue-50 border-r-4 border-r-[var(--schuldata-primary)]' : ''
              }`}
              onClick={() => setSelectedConversation(conversation.id)}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-gradient-to-br from-purple-400 to-blue-400 text-white">
                      {conversation.participant.avatar}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">{conversation.unreadCount}</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`font-medium truncate ${conversation.unreadCount > 0 ? 'text-gray-900' : 'text-gray-700'}`}>
                      {conversation.participant.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      {conversation.isImportant && (
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      )}
                      <span className="text-xs text-gray-500">
                        {formatTimestamp(conversation.lastMessage.timestamp)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-1">{conversation.participant.role}</p>
                  
                  {conversation.subject && (
                    <p className="text-sm font-medium text-gray-800 mb-1 truncate">
                      {conversation.subject}
                    </p>
                  )}

                  <p className={`text-sm truncate ${conversation.unreadCount > 0 ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                    {conversation.lastMessage.sender === 'me' ? 'Vous: ' : ''}
                    {conversation.lastMessage.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredConversations.length === 0 && (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Aucune conversation</h3>
            <p className="text-gray-600 text-sm">
              {searchTerm || filter !== 'all' 
                ? 'Aucune conversation ne correspond à vos critères'
                : 'Vous n\'avez pas encore de messages'
              }
            </p>
          </div>
        )}
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col bg-white">
          {(() => {
            const conversation = conversations.find(c => c.id === selectedConversation);
            if (!conversation) return null;

            return (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedConversation(null)}
                        className="md:hidden p-2"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </Button>
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-gradient-to-br from-purple-400 to-blue-400 text-white">
                          {conversation.participant.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h2 className="font-medium text-gray-900">{conversation.participant.name}</h2>
                        <p className="text-sm text-gray-600">{conversation.participant.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {conversation.subject && (
                    <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-900">Sujet: {conversation.subject}</p>
                    </div>
                  )}
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto">
                  <div className="space-y-4">
                    {(messages[selectedConversation] || []).map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        {message.sender === 'them' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gradient-to-br from-purple-400 to-blue-400 text-white text-sm">
                              {conversation.participant.avatar}
                            </AvatarFallback>
                          </Avatar>
                        )}

                        <div className={`max-w-[70%] ${message.sender === 'me' ? 'order-1' : ''}`}>
                          <div className={`p-3 rounded-lg ${
                            message.sender === 'me'
                              ? 'bg-[var(--schuldata-primary)] text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="text-sm">{message.content}</p>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatTimestamp(message.timestamp)}
                          </p>
                        </div>

                        {message.sender === 'me' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gray-300 text-gray-600 text-sm">
                              Moi
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex gap-3">
                    <Button variant="ghost" size="icon" className="flex-shrink-0">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <div className="flex-1">
                      <Textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Tapez votre message..."
                        className="min-h-[40px] resize-none"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            sendMessage();
                          }
                        }}
                      />
                    </div>
                    <Button
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90 flex-shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      ) : (
        <div className="flex-1 hidden md:flex items-center justify-center bg-gray-50">
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Sélectionnez une conversation</h3>
            <p className="text-gray-600 text-sm">
              Choisissez une conversation pour commencer à échanger
            </p>
          </div>
        </div>
      )}
    </div>
  );
}