import React, { useState, useEffect } from 'react';
import { blockchainAPI } from '../api/blockchain';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    totalBlocks: 0,
    totalTransactions: 0,
    pendingTransactions: 0,
    isValid: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [blocksRes, transactionsRes, pendingRes, validationRes] = await Promise.all([
        blockchainAPI.getAllBlocks(),
        blockchainAPI.getAllTransactions(),
        blockchainAPI.getPendingTransactions(),
        blockchainAPI.validateChain(),
      ]);

      setStats({
        totalBlocks: blocksRes.data.data.length,
        totalTransactions: transactionsRes.data.data.length,
        pendingTransactions: pendingRes.data.data.length,
        isValid: validationRes.data.valid,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleMineBlock = async () => {
    if (stats.pendingTransactions === 0) {
      setMessage('No pending transactions to mine!');
      return;
    }

    setLoading(true);
    setMessage('Mining block... Please wait...');

    try {
      const response = await blockchainAPI.mineBlock();
      setMessage(`✅ Block mined successfully! Nonce: ${response.data.data.nonce}`);
      fetchStats(); // Refresh stats
    } catch (error) {
      setMessage('❌ Error mining block: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleValidateChain = async () => {
    setLoading(true);
    setMessage('Validating blockchain...');

    try {
      const response = await blockchainAPI.validateChain();
      if (response.data.valid) {
        setMessage('✅ ' + response.data.message);
      } else {
        setMessage('❌ ' + response.data.message);
      }
      fetchStats();
    } catch (error) {
      setMessage('❌ Error validating chain: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h1>🔗 Blockchain Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Blocks</h3>
          <p className="stat-value">{stats.totalBlocks}</p>
        </div>
        <div className="stat-card">
          <h3>Total Transactions</h3>
          <p className="stat-value">{stats.totalTransactions}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Transactions</h3>
          <p className="stat-value pending">{stats.pendingTransactions}</p>
        </div>
        <div className="stat-card">
          <h3>Blockchain Status</h3>
          <p className={`stat-value ${stats.isValid ? 'valid' : stats.isValid === false ? 'invalid' : ''}`}>
            {stats.isValid === null ? 'Loading...' : stats.isValid ? '✅ Valid' : '❌ Invalid'}
          </p>
        </div>
      </div>

      <div className="actions">
        <button 
          onClick={handleMineBlock} 
          disabled={loading || stats.pendingTransactions === 0}
          className="btn btn-primary"
        >
          {loading ? '⛏️ Mining...' : '⛏️ Mine Block'}
        </button>
        <button 
          onClick={handleValidateChain} 
          disabled={loading}
          className="btn btn-secondary"
        >
          {loading ? 'Validating...' : '🔍 Validate Chain'}
        </button>
        <button 
          onClick={fetchStats}
          className="btn btn-refresh"
        >
          🔄 Refresh
        </button>
      </div>

      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : message.includes('❌') ? 'error' : 'info'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Dashboard;