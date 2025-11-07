import React, { useState, useEffect } from 'react';
import { blockchainAPI } from '../api/blockchain';
import './TransactionList.css';

function TransactionList({ refresh }) {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'mined'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, [refresh, filter]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      let response;
      if (filter === 'pending') {
        response = await blockchainAPI.getPendingTransactions();
      } else {
        response = await blockchainAPI.getAllTransactions();
      }
      
      let txList = response.data.data;
      
      if (filter === 'mined' && filter !== 'pending') {
        txList = txList.filter(tx => tx.status === 'mined');
      }
      
      setTransactions(txList);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-list">
      <div className="list-header">
        <h2>Transactions</h2>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'pending' ? 'active' : ''} 
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={filter === 'mined' ? 'active' : ''} 
            onClick={() => setFilter('mined')}
          >
            Mined
          </button>
        </div>
      </div>

      {loading ? (
        <p className="loading">Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <p className="no-data">No transactions found.</p>
      ) : (
        <div className="transaction-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Sender</th>
                <th>Receiver</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td>#{tx.id}</td>
                  <td>{tx.sender}</td>
                  <td>{tx.receiver}</td>
                  <td className="amount">${parseFloat(tx.amount).toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${tx.status}`}>
                      {tx.status === 'pending' ? '⏳' : '✅'} {tx.status}
                    </span>
                  </td>
                  <td className="timestamp">
                    {new Date(tx.transaction_timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionList;
