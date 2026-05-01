import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchInteractions } from '../store/interactionSlice';
import LogForm from './LogForm';
import ChatInterface from './ChatInterface';
import InteractionList from './InteractionList';
import './LogInteractionScreen.css';

export default function LogInteractionScreen() {
  const [activeTab, setActiveTab] = useState('form');
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.interactions);

  useEffect(() => {
    dispatch(fetchInteractions());
  }, [dispatch]);

  return (
    <div className="screen">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">⚕</span>
          <span className="logo-text">MedCRM</span>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">Log Interaction</div>
          <div className="nav-item">HCP Directory</div>
          <div className="nav-item">Analytics</div>
          <div className="nav-item">Settings</div>
        </nav>
        <div className="sidebar-user">
          <div className="user-avatar">JD</div>
          <div className="user-info">
            <div className="user-name">John Doe</div>
            <div className="user-role">Field Rep</div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main">
        <header className="topbar">
          <div>
            <h1 className="page-title">Log HCP Interaction</h1>
            <p className="page-sub">Record your healthcare professional visits</p>
          </div>
          <div className="topbar-badge">{list.length} logged today</div>
        </header>

        {/* Tab switcher */}
        <div className="tab-bar">
          <button
            className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            📋 Structured Form
          </button>
          <button
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            💬 AI Chat
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            🕒 History
          </button>
        </div>

        {/* Tab content */}
        <div className="tab-content">
          {activeTab === 'form' && <LogForm />}
          {activeTab === 'chat' && <ChatInterface />}
          {activeTab === 'history' && <InteractionList />}
        </div>
      </main>
    </div>
  );
}