// src/components/ChatDisplay.tsx

import React from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
}

interface ChatDisplayProps {
  messages: Message[];
}

const ChatDisplay: React.FC<ChatDisplayProps> = ({ messages }) => {
  return (
    <div style={{ flexGrow: 1, overflowY: 'auto', padding: '10px' }}>
      {messages.map((message) => (
        <div
          key={message.id}
          style={{
            marginBottom: '10px',
            padding: '10px',
            borderRadius: '8px',
            maxWidth: '70%',
            wordWrap: 'break-word',
            marginLeft: message.sender === 'user' ? 'auto' : '0',
            backgroundColor: message.sender === 'user' ? '#e0f7fa' : '#f0f0f0',
          }}
        >
          <strong>{message.sender === 'user' ? 'You' : 'CogniSync'}:</strong> {message.text}
        </div>
      ))}
    </div>
  );
};

export default ChatDisplay;