import React, { useState } from 'react';
import { Upload, ChevronDown, ChevronUp, Trash2, Heart } from 'lucide-react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function MissionCard({ 
  mission, 
  idx, 
  onUpdateField, 
  onDelete,
  onImageUpload 
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const imgUrl = mission.image || 'https://placehold.co/100x100?text=No+Image';

  if (!isExpanded) {
    return (
      <div 
        className="cms-card mission-card-collapsed" 
        style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--gray-200)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--white)' }}
        onClick={() => setIsExpanded(true)}
      >
        <div style={{ display: 'flex', gap: '16px', padding: '16px', alignItems: 'center' }}>
          <img 
            src={imgUrl} 
            style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--gray-100)' }} 
            alt={mission.title} 
            onError={e => e.target.src = 'https://placehold.co/100x100?text=No+Image'}
          />
          <div style={{ flexGrow: 1 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>{mission.title}</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: 'var(--dark-light)' }}>
              Goal: <strong>₹{Number(mission.target).toLocaleString('en-IN')}</strong> | Raised: <strong>₹{Number(mission.raised).toLocaleString('en-IN')}</strong>
            </p>
          </div>
          <div style={{ color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>Click to Edit</span>
            <ChevronDown size={18} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cms-card" style={{ border: '2px solid var(--primary)', borderRadius: '12px', overflow: 'hidden' }}>
      <div className="cms-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F0F7FF', borderBottom: '1px solid var(--gray-200)' }}>
        <span className="cms-card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800 }}>
          <Heart size={16} color="var(--primary)" /> Editing Campaign: {mission.title}
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="outline" className="btn-sm" onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
            <ChevronUp size={14} /> Collapse
          </Button>
          <Button variant="danger" className="btn-sm" onClick={(e) => { e.stopPropagation(); onDelete(mission.campaignId); }}>
            <Trash2 size={14} /> Delete
          </Button>
        </div>
      </div>
      <div className="cms-card-body" style={{ padding: '20px' }}>
        <div className="cms-form">
          <Input 
            label="Campaign Title" 
            type="text" 
            value={mission.title} 
            onChange={e => onUpdateField(idx, 'title', e.target.value)} 
          />
          <TextArea 
            label="Campaign Description" 
            value={mission.text} 
            onChange={e => onUpdateField(idx, 'text', e.target.value)} 
          />
          <div className="form-row">
            <Input 
              label="Raised Amount (INR)" 
              type="number" 
              value={mission.raised} 
              onChange={e => onUpdateField(idx, 'raised', Number(e.target.value))} 
            />
            <Input 
              label="Target Goal Amount (INR)" 
              type="number" 
              value={mission.target} 
              onChange={e => onUpdateField(idx, 'target', Number(e.target.value))} 
            />
          </div>
          <Input 
            label="Campaign Action ID (Unique identifier, e.g. mission_cows)" 
            type="text" 
            value={mission.campaignId} 
            onChange={e => onUpdateField(idx, 'campaignId', e.target.value)} 
          />
          <Input 
            label="Image Resource Link (URL)" 
            type="text" 
            value={mission.image.startsWith('data:') ? 'Base64 image...' : mission.image} 
            onChange={e => onUpdateField(idx, 'image', e.target.value)} 
          />
        </div>
        <div className="image-preview-wrapper" style={{ marginTop: '16px' }}>
          <img src={mission.image} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
          <div className="file-upload-btn">
            <Upload size={16} /> Upload Local Image
            <input type="file" accept="image/*" onChange={e => onImageUpload(e, idx, 'mission')} />
          </div>
        </div>
      </div>
    </div>
  );
}
