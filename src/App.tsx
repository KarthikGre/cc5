import React, { useState } from 'react';
import ChatDisplay from './components/ChatDisplay';
import ChatInput from './components/ChatInput';
import DemoControls from './components/DemoControls';
import axios from 'axios';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  isUpdating?: boolean;
}

// Check the environment variable to determine if we should use the mock API
const isMockApiEnabled = process.env.REACT_APP_USE_MOCK_API === 'true';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSendMessage = async (text: string) => {
    const newMessage: Message = { id: messages.length, text, sender: 'user' };
    setMessages((prevMessages) => [...prevMessages, newMessage]);

    const thinkingMessage: Message = { id: messages.length + 1, text: "CogniSync is thinking...", sender: 'ai', isUpdating: true };
    setMessages((prevMessages) => [...prevMessages, thinkingMessage]);

    if (isMockApiEnabled) {
      // Use the mock response with a delay
      setTimeout(() => {
        setMessages((prevMessages) => {
          const updatedMessages = prevMessages.map(msg =>
            msg.isUpdating ? { ...msg, text: "I am a mock AI response for your question.", isUpdating: false } : msg
          );
          return updatedMessages;
        });
      }, 1500);
    } else {
      // Use the real API call
      try {
        const response = await axios.post('http://127.0.0.1:8000/chat', { query: text });
        setMessages((prevMessages) => {
          const updatedMessages = prevMessages.map(msg =>
            msg.isUpdating ? { ...msg, text: response.data.answer, isUpdating: false } : msg
          );
          return updatedMessages;
        });
      } catch (error) {
        console.error("Error fetching AI response:", error);
        setMessages((prevMessages) => {
          const updatedMessages = prevMessages.map(msg =>
            msg.isUpdating ? { ...msg, text: "Sorry, something went wrong.", isUpdating: false } : msg
          );
          return updatedMessages;
        });
      }
    }
  };

  const handleSimulateDataUpdate = () => {
    const updateMessage: Message = {
      id: messages.length,
      text: "🔔 Data in Jira has been updated. The knowledge base is self-updating...",
      sender: 'ai',
    };
    setMessages((prevMessages) => [...prevMessages, updateMessage]);

    setTimeout(() => {
      const updatedResponse: Message = {
        id: messages.length + 1,
        text: "Based on the latest data, the 'Project Alpha' deadline is now **October 30th**.",
        sender: 'ai',
      };
      setMessages((prevMessages) => [...prevMessages, updatedResponse]);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', margin: 'auto', border: '1px solid #ccc', maxWidth: '800px' }}>
      <DemoControls onSimulateDataUpdate={handleSimulateDataUpdate} />
      <ChatDisplay messages={messages} />
      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
}

export default App;