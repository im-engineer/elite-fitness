import { useState } from 'react';
import { useNavigate } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { 
  ArrowLeft, Send, Search, Paperclip, Smile, MoreVertical, Phone, Video
} from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
}

interface Chat {
  id: string;
  memberName: string;
  memberId: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

export function MessagesPage() {
  const navigate = useNavigate();
  const [selectedChat, setSelectedChat] = useState<string | null>('1');
  const [messageText, setMessageText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const chats: Chat[] = [
    {
      id: '1',
      memberName: 'John Davis',
      memberId: '1',
      lastMessage: 'Thanks for the workout plan!',
      timestamp: '2 min ago',
      unread: 2,
      online: true
    },
    {
      id: '2',
      memberName: 'Sarah Williams',
      memberId: '2',
      lastMessage: 'Can we reschedule tomorrow\'s session?',
      timestamp: '15 min ago',
      unread: 1,
      online: true
    },
    {
      id: '3',
      memberName: 'Michael Brown',
      memberId: '3',
      lastMessage: 'Great session today!',
      timestamp: '1 hour ago',
      unread: 0,
      online: false
    },
    {
      id: '4',
      memberName: 'Emily Chen',
      memberId: '4',
      lastMessage: 'What supplements do you recommend?',
      timestamp: '2 hours ago',
      unread: 3,
      online: true
    }
  ];

  const messages: Record<string, Message[]> = {
    '1': [
      {
        id: '1',
        senderId: '1',
        senderName: 'John Davis',
        text: 'Hi! I just finished today\'s workout.',
        timestamp: '10:30 AM',
        isOwn: false
      },
      {
        id: '2',
        senderId: 'trainer',
        senderName: 'You',
        text: 'Great job! How are you feeling?',
        timestamp: '10:32 AM',
        isOwn: true
      },
      {
        id: '3',
        senderId: '1',
        senderName: 'John Davis',
        text: 'Pretty good! The HIIT was intense though.',
        timestamp: '10:33 AM',
        isOwn: false
      },
      {
        id: '4',
        senderId: 'trainer',
        senderName: 'You',
        text: 'That\'s normal! Make sure to stretch and stay hydrated. I\'ll prepare your next workout plan.',
        timestamp: '10:35 AM',
        isOwn: true
      },
      {
        id: '5',
        senderId: '1',
        senderName: 'John Davis',
        text: 'Thanks for the workout plan!',
        timestamp: '10:45 AM',
        isOwn: false
      }
    ],
    '2': [
      {
        id: '1',
        senderId: '2',
        senderName: 'Sarah Williams',
        text: 'Hey! I have a conflict tomorrow.',
        timestamp: '9:15 AM',
        isOwn: false
      },
      {
        id: '2',
        senderId: '2',
        senderName: 'Sarah Williams',
        text: 'Can we reschedule tomorrow\'s session?',
        timestamp: '9:16 AM',
        isOwn: false
      }
    ]
  };

  const filteredChats = chats.filter(chat =>
    chat.memberName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Here you would add the message to the state
      console.log('Sending message:', messageText);
      setMessageText('');
    }
  };

  const selectedChatData = chats.find(c => c.id === selectedChat);
  const currentMessages = selectedChat ? messages[selectedChat] || [] : [];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/trainer')}
            className="mb-4 flex items-center gap-2 text-[#475569] hover:text-[#0c4a6e] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-[#0f172a]">Messages</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
          {/* Chat List */}
          <div className="lg:col-span-1">
            <GlassCard className="h-full flex flex-col">
              {/* Search */}
              <div className="p-4 border-b border-white/20">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                  <input
                    type="text"
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-full backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] placeholder-[#94a3b8] focus:outline-none focus:border-[#0c4a6e] text-sm"
                  />
                </div>
              </div>

              {/* Chats */}
              <div className="flex-1 overflow-y-auto">
                {filteredChats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className={`w-full p-4 flex items-center gap-3 border-b border-white/10 hover:bg-white/30 transition-all ${
                      selectedChat === chat.id ? 'bg-white/40' : ''
                    }`}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white font-bold">
                        {chat.memberName.split(' ').map(n => n[0]).join('')}
                      </div>
                      {chat.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#10b981] border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-[#0f172a] text-sm">{chat.memberName}</p>
                        <span className="text-xs text-[#94a3b8]">{chat.timestamp}</span>
                      </div>
                      <p className="text-sm text-[#475569] truncate">{chat.lastMessage}</p>
                    </div>
                    {chat.unread > 0 && (
                      <div className="w-5 h-5 rounded-full bg-[#ef4444] text-white text-xs flex items-center justify-center font-semibold">
                        {chat.unread}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2">
            <GlassCard className="h-full flex flex-col">
              {selectedChatData ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-white/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white font-bold text-sm">
                          {selectedChatData.memberName.split(' ').map(n => n[0]).join('')}
                        </div>
                        {selectedChatData.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#10b981] border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-[#0f172a]">{selectedChatData.memberName}</p>
                        <p className="text-xs text-[#475569]">
                          {selectedChatData.online ? 'Online' : 'Offline'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-full hover:bg-white/30 transition-all">
                        <Phone className="w-5 h-5 text-[#059669]" />
                      </button>
                      <button className="p-2 rounded-full hover:bg-white/30 transition-all">
                        <Video className="w-5 h-5 text-[#7c3aed]" />
                      </button>
                      <button className="p-2 rounded-full hover:bg-white/30 transition-all">
                        <MoreVertical className="w-5 h-5 text-[#475569]" />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {currentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${message.isOwn ? 'order-2' : 'order-1'}`}>
                          <div
                            className={`p-3 rounded-2xl ${
                              message.isOwn
                                ? 'bg-[#0c4a6e] text-white rounded-br-sm'
                                : 'bg-white/60 text-[#0f172a] rounded-bl-sm'
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                          </div>
                          <p className={`text-xs text-[#94a3b8] mt-1 ${message.isOwn ? 'text-right' : 'text-left'}`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-white/20">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-full hover:bg-white/30 transition-all">
                        <Paperclip className="w-5 h-5 text-[#475569]" />
                      </button>
                      <button className="p-2 rounded-full hover:bg-white/30 transition-all">
                        <Smile className="w-5 h-5 text-[#475569]" />
                      </button>
                      <input
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-3 rounded-full backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] placeholder-[#94a3b8] focus:outline-none focus:border-[#0c4a6e]"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="p-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-white/40 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-[#94a3b8]" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#0f172a] mb-2">No Chat Selected</h3>
                    <p className="text-[#475569]">Select a member to start messaging</p>
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
