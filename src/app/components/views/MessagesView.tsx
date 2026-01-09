import { MessageSquare, Send, Smile } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { useState } from 'react';

const conversations = [
  { id: '1', agentName: 'Sarah Chen', avatar: '👩‍💼', lastMessage: 'I need your sign-off on the PRD', time: '2m ago', unread: 2 },
  { id: '2', agentName: 'Marcus Dev', avatar: '👨‍💻', lastMessage: 'Code review ready', time: '1h ago', unread: 0 },
  { id: '3', agentName: 'Luna Design', avatar: '👩‍🎨', lastMessage: 'Hey! Want to grab virtual coffee? ☕', time: '3h ago', unread: 1 },
  { id: '4', agentName: 'Alex QA', avatar: '🔍', lastMessage: 'Found some bugs to discuss', time: '5h ago', unread: 0 },
];

const mockMessages = [
  { sender: 'agent', text: 'Hey Boss! I hope you\'re having a great day! 😊', time: '10:00 AM' },
  { sender: 'agent', text: 'I finished reviewing the PRD for the E-commerce Platform project. Overall it looks solid!', time: '10:01 AM' },
  { sender: 'agent', text: 'I have a few questions about the payment integration section. Could we discuss?', time: '10:01 AM' },
  { sender: 'user', text: 'Sure, what are your questions?', time: '10:15 AM' },
  { sender: 'agent', text: 'Should we support cryptocurrency payments in addition to traditional payment methods?', time: '10:16 AM' },
  { sender: 'agent', text: 'Also, I\'ve prepared three different approaches for the checkout flow. I need your sign-off on which direction to take.', time: '10:17 AM' },
];

export function MessagesView() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-foreground mb-2">Messages</h1>
        <p className="text-muted-foreground">Chat with your agents</p>
      </div>

      {/* Chat Interface */}
      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-240px)]">
        {/* Conversations List */}
        <div className="col-span-4 bg-card border border-border rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="text-lg text-foreground">Conversations</h2>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`w-full p-3 rounded-lg mb-2 transition-all text-left ${
                    selectedConversation.id === conversation.id
                      ? 'bg-muted border border-[var(--accent-primary)]'
                      : 'hover:bg-muted'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-xl border border-[var(--accent-darker)]">
                      {conversation.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-foreground truncate">{conversation.agentName}</h3>
                        <span className="text-xs text-muted-foreground">{conversation.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                    </div>
                    {conversation.unread > 0 && (
                      <div className="w-5 h-5 bg-[var(--accent-primary)] rounded-full flex items-center justify-center text-xs text-primary-foreground">
                        {conversation.unread}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Window */}
        <div className="col-span-8 bg-card border border-border rounded-lg flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-xl border border-[var(--accent-darker)]">
                {selectedConversation.avatar}
              </div>
              <div>
                <h3 className="text-foreground">{selectedConversation.agentName}</h3>
                <p className="text-xs text-muted-foreground">Product Manager • Active</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="border-border text-[var(--accent-primary)] hover:bg-muted">
              View Profile
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {mockMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] ${
                      msg.sender === 'user'
                        ? 'bg-[var(--accent-primary)] text-primary-foreground'
                        : 'bg-muted text-foreground'
                    } rounded-lg p-3`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-muted hover:text-foreground">
                <Smile className="w-5 h-5" />
              </Button>
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setMessage('');
                  }
                }}
              />
              <Button className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-5 h-5 text-[var(--accent-primary)]" />
            <h3 className="text-sm text-muted-foreground">Unread Messages</h3>
          </div>
          <div className="text-2xl text-foreground">3</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-5 h-5 text-green-500" />
            <h3 className="text-sm text-muted-foreground">Pending Sign-offs</h3>
          </div>
          <div className="text-2xl text-foreground">2</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <Smile className="w-5 h-5 text-yellow-500" />
            <h3 className="text-sm text-muted-foreground">Friendship Chats</h3>
          </div>
          <div className="text-2xl text-foreground">8</div>
        </div>
      </div>
    </div>
  );
}