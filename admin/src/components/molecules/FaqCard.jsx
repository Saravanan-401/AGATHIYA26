import React, { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function FaqCard({
  faq,
  idx,
  onUpdateField,
  onDelete
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isExpanded) {
    return (
      <div 
        className="cms-card faq-card-collapsed" 
        style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--gray-200)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--white)' }}
        onClick={() => setIsExpanded(true)}
      >
        <div style={{ display: 'flex', gap: '16px', padding: '16px', alignItems: 'center' }}>
          <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center' }}>
            <HelpCircle size={24} />
          </div>
          <div style={{ flexGrow: 1 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>{faq.question}</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: 'var(--dark-light)', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}>
              {faq.answer}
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
          <HelpCircle size={16} color="var(--primary)" /> Editing FAQ Item #{idx + 1}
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
            label="FAQ Question" 
            type="text" 
            value={faq.question} 
            onChange={e => onUpdateField(idx, 'question', e.target.value)} 
          />
          <TextArea 
            label="FAQ Answer" 
            rows={4}
            value={faq.answer} 
            onChange={e => onUpdateField(idx, 'answer', e.target.value)} 
          />
        </div>
      </div>
    </div>
  );
}
