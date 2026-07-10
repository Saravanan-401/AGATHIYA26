import React from 'react';
import { Upload } from 'lucide-react';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function MissionCard({ 
  mission, 
  idx, 
  onUpdateField, 
  onImageUpload 
}) {
  return (
    <div className="cms-card">
      <div className="cms-card-header">
        <span className="cms-card-title">Monthly Campaign: {mission.title}</span>
      </div>
      <div className="cms-card-body">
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
            label="Image Resource Link (URL)" 
            type="text" 
            value={mission.image.startsWith('data:') ? 'Base64 image...' : mission.image} 
            onChange={e => onUpdateField(idx, 'image', e.target.value)} 
          />
        </div>
        <div className="image-preview-wrapper">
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
