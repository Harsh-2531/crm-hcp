import React from 'react';
import { useSelector } from 'react-redux';
import './InteractionList.css';

export default function InteractionList() {
  const { list } = useSelector((s) => s.interactions);

  if (list.length === 0) return (
    <div className="empty-list">
      <p>No interactions logged yet.</p>
      <p className="hint-text">Use the Form or Chat tab to log your first HCP visit.</p>
    </div>
  );

  return (
    <div className="interaction-list">
      <h2 className="list-title">Interaction History</h2>
      {list.map((item, i) => (
        <div key={i} className="interaction-card">
          <div className="card-top">
            <div>
              <div className="hcp-name">{item.hcp_name}</div>
              <div className="hcp-specialty">{item.specialty}</div>
            </div>
            <span className="type-badge">{item.interaction_type}</span>
          </div>
          {item.product_discussed && (
            <div className="product-tag">💊 {item.product_discussed}</div>
          )}
          {item.notes && <div className="card-notes">{item.notes}</div>}
          {item.follow_up_date && (
            <div className="followup">📅 Follow-up: {item.follow_up_date}</div>
          )}
        </div>
      ))}
    </div>
  );
}