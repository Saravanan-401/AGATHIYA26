import React, { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp, Image, Building } from 'lucide-react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

export default function PartnerCard({
  partner,
  idx,
  onUpdateField,
  onDelete,
  onImageUpload
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleLogoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      if (base64) {
        onUpdateField(idx, 'image', base64);
      }
    };
    reader.onerror = () => {
      alert('Failed to upload partner logo image.');
    };
    reader.readAsDataURL(file);
  };

  if (!isExpanded) {
    return (
      <div 
        className="cms-card partner-card-collapsed" 
        style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--gray-200)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--white)' }}
        onClick={() => setIsExpanded(true)}
      >
        <div style={{ display: 'flex', gap: '16px', padding: '16px', alignItems: 'center' }}>
          <div style={{ width: '60px', height: '40px', border: '1px solid var(--gray-200)', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {partner.image ? (
              <img src={partner.image} alt={partner.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            ) : (
              <Building size={20} color="var(--gray-400)" />
            )}
          </div>
          <div style={{ flexGrow: 1 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>{partner.name}</h3>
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
          <Building size={16} color="var(--primary)" /> Editing Partner NGO #{idx + 1}
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="outline" className="btn-sm" onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
            <ChevronUp size={14} /> Collapse
          </Button>
          <Button variant="danger" className="btn-sm" onClick={(e) => { e.stopPropagation(); onDelete(idx); }}>
            <Trash2 size={14} /> Delete
          </Button>
        </div>
      </div>
      <div className="cms-card-body" style={{ padding: '20px' }}>
        <div className="cms-form">
          <Input 
            label="NGO Partner Name" 
            type="text" 
            value={partner.name} 
            onChange={e => onUpdateField(idx, 'name', e.target.value)} 
          />

          <div style={{ marginBottom: '18px' }}>
            <label className="cms-label" style={{ display: 'block', fontWeight: 700, marginBottom: '6px', fontSize: '0.875rem', color: 'var(--dark)' }}>
              Partner Logo Image
            </label>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ width: '120px', height: '60px', border: '1px solid var(--gray-300)', borderRadius: '8px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fcfcfc' }}>
                {partner.image ? (
                  <img src={partner.image} alt={partner.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                ) : (
                  <Image size={24} color="var(--gray-400)" />
                )}
              </div>
              <div style={{ flexGrow: 1 }}>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleLogoFileChange}
                  style={{ display: 'none' }}
                  id={`partner-logo-upload-${idx}`}
                />
                <label 
                  htmlFor={`partner-logo-upload-${idx}`}
                  style={{
                    display: 'inline-block',
                    padding: '8px 16px',
                    backgroundColor: 'var(--primary)',
                    color: 'var(--white)',
                    fontWeight: 700,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.opacity = '0.9'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  Choose New Logo
                </label>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.75rem', color: 'var(--dark-light)' }}>
                  Recommended: Transperent PNG, 150x80 pixels. Max size 5MB.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
