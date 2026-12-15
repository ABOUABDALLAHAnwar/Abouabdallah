import React, { useState } from 'react';
import styled from 'styled-components';

const ToggleButton = styled.button`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1001;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background-color: #090d16;
  color: #f8fafc;
  border: 1px solid rgba(72, 200, 240, 0.35);
  border-radius: 10px;
  font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: #48c8f0;
    transform: translateY(-1px);
  }
`;

const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #48c8f0;
`;

const ChatbotWrapper = styled.div`
  width: 400px;
  max-width: calc(100vw - 32px);
  height: 540px;
  max-height: 75vh;
  background-color: #090d16;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 12px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: fixed;
  bottom: 72px;
  right: 20px;
  z-index: 1000;
  font-family: Inter, system-ui, -apple-system, sans-serif;
`;

const StatusBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background-color: #0d1322;
  border-bottom: 1px solid rgba(148, 163, 184, 0.14);
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
  color: #f8fafc;
`;

const MetaBadges = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const MonoBadge = styled.span`
  font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10.5px;
  padding: 2px 7px;
  border-radius: 6px;
  color: #48c8f0;
  background-color: rgba(72, 200, 240, 0.08);
  border: 1px solid rgba(72, 200, 240, 0.22);
`;

const CloseButton = styled.button`
  background: transparent;
  border: 1px solid transparent;
  color: #94a3b8;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  padding: 2px 6px;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    color: #f8fafc;
    border-color: rgba(148, 163, 184, 0.25);
  }
`;

const ChatContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Message = styled.div`
  max-width: 82%;
  padding: 10px 13px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.48;
  word-wrap: break-word;
  align-self: ${(props) => (props.isUser ? 'flex-end' : 'flex-start')};
  background-color: ${(props) => (props.isUser ? 'rgba(72, 200, 240, 0.16)' : '#111827')};
  color: ${(props) => (props.isUser ? '#e0f7ff' : '#e2e8f0')};
  border: 1px solid
    ${(props) => (props.isUser ? 'rgba(72, 200, 240, 0.45)' : 'rgba(148, 163, 184, 0.14)')};
`;

const RoleLabel = styled.div`
  font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  color: ${(props) => (props.isUser ? '#48c8f0' : '#64748b')};
  margin-bottom: 4px;
`;

const InputWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  background-color: #0d1322;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
`;

const TextInput = styled.input`
  flex: 1;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  background-color: #090d16;
  color: #f8fafc;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: #64748b;
  }

  &:focus {
    border-color: #48c8f0;
    box-shadow: 0 0 0 2px rgba(72, 200, 240, 0.16);
  }
`;

const SendButton = styled.button`
  padding: 9px 14px;
  border-radius: 8px;
  border: 1px solid rgba(72, 200, 240, 0.45);
  background-color: rgba(72, 200, 240, 0.14);
  color: #48c8f0;
  font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: #48c8f0;
    color: #090d16;
  }
`;

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: 'Hello, I m Anwar-Bot, LLm powered chatbot created by Anwar to help you?',
      isUser: false,
    },
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = () => {
    if (input.trim()) {
      setMessages((prev) => [...prev, { text: input, isUser: true }]);
      setInput('');
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { text: 'This chatbot is currently under maintenance, it will be active soon.', isUser: false },
        ]);
      }, 1000);
    }
  };

  return (
    <>
      {isOpen && (
        <ChatbotWrapper>
          <StatusBar>
            <BrandGroup>
              <StatusDot />
              <span>anwar-bot · v1</span>
            </BrandGroup>
            <MetaBadges>
              <MonoBadge>rag-pipeline</MonoBadge>
              <MonoBadge>online</MonoBadge>
              <CloseButton
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                ×
              </CloseButton>
            </MetaBadges>
          </StatusBar>

          <ChatContainer>
            {messages.map((message, index) => (
              <Message key={index} isUser={message.isUser}>
                <RoleLabel isUser={message.isUser}>
                  {message.isUser ? 'user' : 'anwar-bot'}
                </RoleLabel>
                {message.text}
              </Message>
            ))}
          </ChatContainer>

          <InputWrapper>
            <TextInput
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
            />
            <SendButton type="button" onClick={handleSendMessage}>
              Send
            </SendButton>
          </InputWrapper>
        </ChatbotWrapper>
      )}

      <ToggleButton type="button" onClick={() => setIsOpen((prev) => !prev)}>
        <StatusDot />
        <span>{isOpen ? 'close' : 'anwar-bot · v1'}</span>
      </ToggleButton>
    </>
  );
};

export default ChatbotWidget;