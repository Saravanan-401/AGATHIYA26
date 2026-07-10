import React from 'react';
import { Upload } from 'lucide-react';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function FundraiserCard({ 
  fund, 
  idx, 
  onUpdateField, 
  onImageUpload 
}) {
  return (
    <div className="cms-card">
      <div className="cms-card-header">
        <span className="cms-card-title">Fundraiser: {fund.title}</span>
      </div>
      <div className="cms-card-body">
        <div className="cms-form">
          <Input 
            label="Fundraiser Title" 
            type="text" 
            value={fund.title} 
            onChange={e => onUpdateField(idx, 'title', e.target.value)} 
          />
          <TextArea 
            label="Description Box" 
            value={fund.text} 
            onChange={e => onUpdateField(idx, 'text', e.target.value)} 
          />
          <div className="form-row">
            <Input 
              label="Raised Amount (INR)" 
              type="number" 
              value={fund.raised} 
              onChange={e => onUpdateField(idx, 'raised', Number(e.target.value))} 
            />
            <Input 
              label="Goal Target (INR)" 
              type="number" 
              value={fund.target} 
              onChange={e => onUpdateField(idx, 'target', Number(e.target.value))} 
            />
          </div>
          <div className="form-row">
            <Input 
              label="Total Donors" 
              type="number" 
              value={fund.donors} 
              onChange={e => onUpdateField(idx, 'donors', Number(e.target.value))} 
            />
            <Input 
              label="Days Left" 
              type="number" 
              value={fund.daysLeft} 
              onChange={e => onUpdateField(idx, 'daysLeft', Number(e.target.value))} 
            />
          </div>
          <Input 
            label="Image Resource Link (URL)" 
            type="text" 
            value={fund.image.startsWith('data:') ? 'Base64 image...' : fund.image} 
            onChange={e => onUpdateField(idx, 'image', e.target.value)} 
          />
        </div>
        <div className="image-preview-wrapper">
          <img src={fund.image} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
          <div className="file-upload-btn">
            <Upload size={16} /> Upload Local Image
            <input type="file" accept="image/*" onChange={e => onImageUpload(e, idx, 'fund')} />
          </div>
        </div>
      </div>
    </div>
  );
}
