import React, { useState } from 'react';
import { Trash2, Upload, Plus, ChevronDown, ChevronUp, Edit3 } from 'lucide-react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function CauseCard({ 
  cause, 
  globalIdx, 
  onUpdateField, 
  onDelete, 
  onUpdateImageAt,
  onAddImage,
  onRemoveImage,
  onImageUploadAt,
  onNewImageUpload
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const images = cause.sliderImages || [];
  const firstImg = images.length > 0 ? images[0] : 'https://placehold.co/100x100?text=No+Image';
  
  if (!isExpanded) {
    return (
      <div 
        className="cms-card cause-card-collapsed" 
        style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--gray-200)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--white)' }}
        onClick={() => setIsExpanded(true)}
      >
        <div style={{ display: 'flex', gap: '16px', padding: '16px', alignItems: 'center' }}>
          {/* Thumbnail */}
          <img 
            src={firstImg} 
            style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--gray-100)' }} 
            alt={cause.title} 
            onError={e => e.target.src = 'https://placehold.co/100x100?text=No+Image'}
          />
          {/* Details Summary */}
          <div style={{ flexGrow: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>{cause.title}</h3>
              <span className="badge badge-secondary" style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px' }}>{cause.category}</span>
            </div>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: 'var(--dark-light)' }}>
              Rate: <strong>₹{cause.price}</strong> per {cause.unit} | <strong>{images.length}</strong> Slider {images.length === 1 ? 'Image' : 'Images'}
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
          <Edit3 size={16} /> Editing: {cause.title}
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="outline" className="btn-sm" onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
            <ChevronUp size={14} /> Collapse Details
          </Button>
          <Button variant="danger" className="btn-sm" onClick={(e) => { e.stopPropagation(); onDelete(cause.slug); }}>
            <Trash2 size={14} /> Delete Cause Page
          </Button>
        </div>
      </div>
      <div className="cms-card-body" style={{ padding: '20px' }}>
        <div className="cms-form">
          <div className="form-row">
            <Input 
              label="Title Name" 
              type="text" 
              value={cause.title} 
              onChange={e => onUpdateField(globalIdx, 'title', e.target.value)} 
            />
            <div className="form-group">
              <label>Category Group</label>
              <select value={cause.category} onChange={e => onUpdateField(globalIdx, 'category', e.target.value)}>
                <option value="Food">Food</option>
                <option value="Child">Child</option>
                <option value="Education">Education</option>
                <option value="Special Events">Special Events</option>
                <option value="Support An Orphanage">Support An Orphanage</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <Input 
              label="Price Rate (INR)" 
              type="number" 
              value={cause.price} 
              onChange={e => onUpdateField(globalIdx, 'price', Number(e.target.value))} 
            />
            <Input 
              label="Pricing Unit" 
              type="text" 
              value={cause.unit} 
              onChange={e => onUpdateField(globalIdx, 'unit', e.target.value)} 
            />
          </div>
          <TextArea 
            label="Description Paragraph" 
            value={cause.description} 
            onChange={e => onUpdateField(globalIdx, 'description', e.target.value)} 
          />
          <Input 
            label="What Is Given / Delivered Details" 
            type="text" 
            value={cause.whatIsGiven} 
            onChange={e => onUpdateField(globalIdx, 'whatIsGiven', e.target.value)} 
          />
        </div>

        {/* Gallery Editor Section */}
        <div style={{ marginTop: '24px', borderTop: '1px solid var(--gray-200)', paddingTop: '16px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '12px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Cause Detail Slider Images
          </h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {images.map((imgUrl, imgIdx) => (
              <div key={imgIdx} style={{ display: 'flex', gap: '12px', alignItems: 'center', backgroundColor: 'var(--light)', padding: '12px', borderRadius: '8px', border: '1px solid var(--gray-100)' }}>
                {/* Thumbnail */}
                <img 
                  src={imgUrl} 
                  style={{ width: '56px', height: '56px', borderRadius: '6px', objectFit: 'cover', border: '1px solid var(--gray-200)' }} 
                  alt={`Slide ${imgIdx + 1}`} 
                  onError={e => e.target.src = 'https://placehold.co/100x100?text=No+Image'} 
                />
                
                {/* Input URL */}
                <div style={{ flexGrow: 1 }}>
                  <Input 
                    label={`Image #${imgIdx + 1} URL`} 
                    type="text" 
                    value={imgUrl.startsWith('data:') ? 'Base64 image...' : imgUrl} 
                    onChange={e => onUpdateImageAt(globalIdx, imgIdx, e.target.value)} 
                  />
                </div>
                
                {/* Replace File */}
                <div className="file-upload-btn btn-sm" style={{ alignSelf: 'flex-end', marginBottom: '8px', fontSize: '0.8rem', padding: '8px 12px' }}>
                  <Upload size={12} /> Replace
                  <input type="file" accept="image/*" onChange={e => onImageUploadAt(e, globalIdx, imgIdx)} />
                </div>
                
                {/* Delete File */}
                <Button 
                  variant="danger" 
                  className="btn-sm" 
                  style={{ alignSelf: 'flex-end', marginBottom: '8px', padding: '10px' }}
                  onClick={() => onRemoveImage(globalIdx, imgIdx)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            ))}
          </div>
          
          {/* Add actions */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <Button 
              variant="outline" 
              className="btn-sm"
              onClick={() => {
                const url = prompt('Enter image URL:');
                if (url) onAddImage(globalIdx, url);
              }}
            >
              <Plus size={14} /> Add Image URL
            </Button>
            
            <div className="file-upload-btn btn-sm">
              <Upload size={14} /> Upload Local Image
              <input type="file" accept="image/*" onChange={e => onNewImageUpload(e, globalIdx)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
