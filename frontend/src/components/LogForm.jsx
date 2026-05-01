import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logInteraction } from '../store/interactionSlice';
import './LogForm.css';

const HCP_SPECIALTIES = ['Cardiologist','Oncologist','Neurologist','Pediatrician','General Physician','Dermatologist','Psychiatrist'];
const INTERACTION_TYPES = ['In-Person Visit','Phone Call','Video Call','Conference','Email Follow-up'];
const PRODUCTS = ['CardioMax 10mg','NeuroShield','OncoPrime','DermaClear','PediCare Plus'];

export default function LogForm() {
  const dispatch = useDispatch();
  const { loading, lastLogged } = useSelector((s) => s.interactions);

  const [form, setForm] = useState({
    hcp_name: '', specialty: '', interaction_type: '',
    product_discussed: '', notes: '', follow_up_date: '',
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(logInteraction(form));
    setSuccess(true);
    setForm({ hcp_name:'', specialty:'', interaction_type:'', product_discussed:'', notes:'', follow_up_date:'' });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div>
      <h2 className="form-title">Interaction Details</h2>
      <p className="form-sub">Fill in the details of your HCP visit</p>

      {success && (
        <div className="alert success">✅ Interaction logged successfully!</div>
      )}

      <form onSubmit={handleSubmit} className="log-form">
        <div className="form-row">
          <div className="form-group">
            <label>HCP Name *</label>
            <input name="hcp_name" value={form.hcp_name} onChange={handleChange}
              placeholder="Dr. Sarah Johnson" required />
          </div>
          <div className="form-group">
            <label>Specialty *</label>
            <select name="specialty" value={form.specialty} onChange={handleChange} required>
              <option value="">Select specialty</option>
              {HCP_SPECIALTIES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Interaction Type *</label>
            <select name="interaction_type" value={form.interaction_type} onChange={handleChange} required>
              <option value="">Select type</option>
              {INTERACTION_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Product Discussed</label>
            <select name="product_discussed" value={form.product_discussed} onChange={handleChange}>
              <option value="">Select product</option>
              {PRODUCTS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div className="form-group full">
          <label>Notes / Summary</label>
          <textarea name="notes" value={form.notes} onChange={handleChange}
            placeholder="Describe the interaction, key discussion points, HCP feedback..."
            rows={4} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Follow-up Date</label>
            <input type="date" name="follow_up_date" value={form.follow_up_date} onChange={handleChange} />
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Logging...' : '📝 Log Interaction'}
        </button>
      </form>
    </div>
  );
}