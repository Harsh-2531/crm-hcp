import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendChatMessage, addChatMessage } from '../store/interactionSlice';
import './ChatInterface.css';

export default function ChatInterface() {
  const dispatch = useDispatch();
  const { chatMessages, loading } = useSelector((s) => s.interactions);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    dispatch(addChatMessage({ role: 'user', content: input }));
    setInput('');
    await dispatch(sendChatMessage(input));
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div className="chat-wrap">
      <div className="chat-header">
        <div className="ai-badge">🤖 AI Agent</div>
        <p className="chat-hint">Describe your interaction naturally — the AI will extract and log the details</p>
      </div>

      <div className="chat-messages">
        {chatMessages.length === 0 && (
          <div className="chat-empty">
            <p>👋 Hi! Tell me about your HCP visit.</p>
            <p className="hint-text">Example: "I visited Dr. Smith, a cardiologist at Apollo Hospital today. We discussed CardioMax 10mg. She was interested and asked for samples. Follow-up next Friday."</p>
          </div>
        )}
        {chatMessages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            <div className="message-bubble">{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div className="message assistant">
            <div className="message-bubble typing">Agent is thinking...</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Describe your HCP interaction..."
          rows={3}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          Send ➤
        </button>
      </div>
    </div>
  );
}