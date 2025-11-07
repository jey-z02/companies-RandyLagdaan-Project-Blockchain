import React, { useState } from 'react';
import { blockchainAPI } from '../api/blockchain';
import './TransactionForm.css';

function TransactionForm({ onTransactionCreated }) {
  const [formData, setFormData] = useState({
    sender: '',
    receiver: '',
    amount: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await blockchainAPI.createTransaction({
        sender: formData.sender,
        receiver: formData.receiver,
        amount: parseFloat(formData.amount),
      });

      setMessage('✅ Transaction created successfully!');
      setFormData({ sender: '', receiver: '', amount: '' });
      
      if (onTransactionCreated) {
        onTransactionCreated(response.data.data);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.errors 
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.message || error.message;
      setMessage('❌ Error: ' + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-form">
      <h2>Create New Transaction</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="sender">Sender</label>
          <input
            type="text"
            id="sender"
            name="sender"
            value={formData.sender}
            onChange={handleChange}
            placeholder="e.g., Alice"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="receiver">Receiver</label>
          <input
            type="text"
            id="receiver"
            name="receiver"
            value={formData.receiver}
            onChange={handleChange}
            placeholder="e.g., Bob"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Creating...' : '💸 Create Transaction'}
        </button>
      </form>

      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default TransactionForm;