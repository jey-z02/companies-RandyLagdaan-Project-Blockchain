import React, { useState, useEffect } from 'react';
import { blockchainAPI } from '../api/blockchain';
import './BlockList.css';

function BlockList({ refresh }) {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedBlock, setExpandedBlock] = useState(null);

  useEffect(() => {
    fetchBlocks();
  }, [refresh]);

  const fetchBlocks = async () => {
    setLoading(true);
    try {
      const response = await blockchainAPI.getAllBlocks();
      setBlocks(response.data.data);
    } catch (error) {
      console.error('Error fetching blocks:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (blockId) => {
    setExpandedBlock(expandedBlock === blockId ? null : blockId);
  };

  const truncateHash = (hash) => {
    return `${hash.substring(0, 10)}...${hash.substring(hash.length - 10)}`;
  };

  return (
    <div className="block-list">
      <h2>Blockchain Blocks</h2>

      {loading ? (
        <p className="loading">Loading blocks...</p>
      ) : blocks.length === 0 ? (
        <p className="no-data">No blocks found. Mine your first block!</p>
      ) : (
        <div className="blocks-container">
          {blocks.map((block, index) => (
            <div key={block.id} className="block-card">
              <div className="block-header" onClick={() => toggleExpand(block.id)}>
                <div className="block-info">
                  <h3>
                    {block.index_no === 0 ? '🌟 Genesis Block' : `📦 Block #${block.index_no}`}
                  </h3>
                  <p className="block-meta">
                    {block.transactions.length} transaction(s) | Nonce: {block.nonce}
                  </p>
                </div>
                <button className="expand-btn">
                  {expandedBlock === block.id ? '▼' : '▶'}
                </button>
              </div>

              {expandedBlock === block.id && (
                <div className="block-details">
                  <div className="detail-row">
                    <strong>Index:</strong>
                    <span>{block.index_no}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Timestamp:</strong>
                    <span>{new Date(block.block_timestamp).toLocaleString()}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Previous Hash:</strong>
                    <span className="hash" title={block.previous_hash}>
                      {truncateHash(block.previous_hash)}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Current Hash:</strong>
                    <span className="hash hash-current" title={block.current_hash}>
                      {truncateHash(block.current_hash)}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Nonce:</strong>
                    <span>{block.nonce}</span>
                  </div>

                  {block.transactions.length > 0 && (
                    <div className="block-transactions">
                      <strong>Transactions:</strong>
                      <ul>
                        {block.transactions.map((tx) => (
                          <li key={tx.id}>
                            {tx.sender} → {tx.receiver}: ${parseFloat(tx.amount).toFixed(2)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {index < blocks.length - 1 && (
                <div className="block-connector">⬇</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlockList;
