import React from 'react';
import { ArrowUp, ArrowDown, Trash2, Upload } from 'lucide-react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function SlideCard({ 
  slide, 
  idx, 
  totalSlides, 
  onUpdateField, 
  onMove, 
  onDelete, 
  onImageUpload 
}) {
  return (
    <div className="cms-card">
      <div className="cms-card-header">
        <span className="cms-card-title">Slide #{idx + 1}: {slide.title || 'Untitled Slide'}</span>
        <div className="cms-card-actions">
          <Button variant="secondary" className="btn-sm" onClick={() => onMove(idx, -1)} disabled={idx === 0}>
            <ArrowUp size={14} />
          </Button>
          <Button variant="secondary" className="btn-sm" onClick={() => onMove(idx, 1)} disabled={idx === totalSlides - 1}>
            <ArrowDown size={14} />
          </Button>
          <Button variant="danger" className="btn-sm" onClick={() => onDelete(idx)}>
            <Trash2 size={14} /> Delete
          </Button>
        </div>
      </div>
      <div className="cms-card-body">
        <div className="cms-form">
          <Input 
            label="Slide Main Heading" 
            type="text" 
            value={slide.title} 
            onChange={e => onUpdateField(idx, 'title', e.target.value)} 
          />
          <TextArea 
            label="Description Paragraph" 
            value={slide.text} 
            onChange={e => onUpdateField(idx, 'text', e.target.value)} 
          />
          <div className="form-row">
            <Input 
              label="Campaign Action ID" 
              type="text" 
              value={slide.campaignId} 
              onChange={e => onUpdateField(idx, 'campaignId', e.target.value)} 
            />
            <Input 
              label="Inspiring Button Label" 
              type="text" 
              value={slide.btnText} 
              onChange={e => onUpdateField(idx, 'btnText', e.target.value)} 
            />
          </div>
          <Input 
            label="Image Resource Link (URL)" 
            type="text" 
            value={slide.image.startsWith('data:') ? 'Base64 image...' : slide.image} 
            onChange={e => onUpdateField(idx, 'image', e.target.value)} 
          />
        </div>
        <div className="image-preview-wrapper">
          <img src={slide.image} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
          <div className="file-upload-btn">
            <Upload size={16} /> Upload Local Image
            <input type="file" accept="image/*" onChange={e => onImageUpload(e, idx, 'slide')} />
          </div>
        </div>
      </div>
    </div>
  );
}
