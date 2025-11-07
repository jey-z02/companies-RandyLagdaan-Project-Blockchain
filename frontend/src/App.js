import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import BlockList from './components/BlockList';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTransactionCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🔗 Simple Blockchain Application</h1>
        <p>Built with Laravel & React</p>
      </header>

      <nav className="tab-navigation">
        <button
          className={activeTab === 'dashboard' ? 'active' : ''}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={activeTab === 'transactions' ? 'active' : ''}
          onClick={() => setActiveTab('transactions')}
        >
          💸 Transactions
        </button>
        <button
          className={activeTab === 'blocks' ? 'active' : ''}
          onClick={() => setActiveTab('blocks')}
        >
          📦 Blocks
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'dashboard' && (
          <>
            <Dashboard key={refreshKey} />
            <TransactionForm onTransactionCreated={handleTransactionCreated} />
          </>
        )}

        {activeTab === 'transactions' && (
          <>
            <TransactionForm onTransactionCreated={handleTransactionCreated} />
            <TransactionList refresh={refreshKey} />
          </>
        )}

        {activeTab === 'blocks' && (
          <BlockList refresh={refreshKey} />
        )}
      </main>

      <footer className="app-footer">
        <p>Individual Project 2 - Simple Blockchain Application</p>
        <p>© 2025 | Laravel 12 • PostgreSQL • ReactJS</p>
      </footer>
    </div>
  );
}

export default App;
