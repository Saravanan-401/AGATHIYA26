import React, { useState } from 'react';
import { Trash2, Upload, ChevronDown, ChevronUp, Edit3 } from 'lucide-react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import TextArea from '../atoms/TextArea';

export default function BlogCard({
  post,
  globalIdx,
  onUpdateField,
  onDelete,
  onImageUpload,
  campaigns = []
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const imgUrl = post.image || 'https://placehold.co/100x100?text=No+Image';

  const handleCampaignChange = (e) => {
    const selectedId = e.target.value;
    const selectedCamp = campaigns.find(c => c.campaignId === selectedId);
    onUpdateField(globalIdx, 'campaignId', selectedId);
    if (selectedCamp) {
      onUpdateField(globalIdx, 'campaignTitle', selectedCamp.title);
    }
  };

  if (!isExpanded) {
    return (
      <div 
        className="cms-card blog-card-collapsed" 
        style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid var(--gray-200)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--white)' }}
        onClick={() => setIsExpanded(true)}
      >
        <div style={{ display: 'flex', gap: '16px', padding: '16px', alignItems: 'center' }}>
          {/* Thumbnail */}
          <img 
            src={imgUrl} 
            style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--gray-100)' }} 
            alt={post.title} 
            onError={e => e.target.src = 'https://placehold.co/100x100?text=No+Image'}
          />
          {/* Details Summary */}
          <div style={{ flexGrow: 1 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>{post.title}</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: 'var(--dark-light)' }}>
              By <strong>{post.author}</strong> on <strong>{post.date}</strong>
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
          <Edit3 size={16} /> Editing Blog Post: {post.title}
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="outline" className="btn-sm" onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
            <ChevronUp size={14} /> Collapse
          </Button>
          <Button variant="danger" className="btn-sm" onClick={(e) => { e.stopPropagation(); onDelete(post.slug); }}>
            <Trash2 size={14} /> Delete Blog Post
          </Button>
        </div>
      </div>
      <div className="cms-card-body" style={{ padding: '20px' }}>
        <div className="cms-form">
          <div className="form-row">
            <Input 
              label="Blog Post Title" 
              type="text" 
              value={post.title} 
              onChange={e => onUpdateField(globalIdx, 'title', e.target.value)} 
            />
            <Input 
              label="Author Name" 
              type="text" 
              value={post.author} 
              onChange={e => onUpdateField(globalIdx, 'author', e.target.value)} 
            />
          </div>
          <div className="form-row">
            <Input 
              label="Published Date" 
              type="text" 
              placeholder="e.g. 7 June 2024"
              value={post.date} 
              onChange={e => onUpdateField(globalIdx, 'date', e.target.value)} 
            />
            <div className="form-group">
              <label>Linked Campaign Cause</label>
              <select value={post.campaignId} onChange={handleCampaignChange}>
                <option value="">-- No associated campaign --</option>
                {campaigns.map(c => (
                  <option key={c.campaignId} value={c.campaignId}>{c.title}</option>
                ))}
              </select>
            </div>
          </div>
          <TextArea 
            label="Post Excerpt / Short Summary" 
            value={post.excerpt} 
            onChange={e => onUpdateField(globalIdx, 'excerpt', e.target.value)} 
          />
          <TextArea 
            label="Rich Text Content (HTML Format Support)" 
            rows={10}
            value={post.content} 
            onChange={e => onUpdateField(globalIdx, 'content', e.target.value)} 
          />
          <div className="form-row">
            <Input 
              label="Cover Image Source (URL)" 
              type="text" 
              value={post.image.startsWith('data:') ? 'Base64 Local Image...' : post.image} 
              onChange={e => onUpdateField(globalIdx, 'image', e.target.value)} 
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginTop: '16px', borderTop: '1px solid var(--gray-200)', paddingTop: '16px' }}>
          <img 
            src={imgUrl} 
            style={{ width: '120px', height: '80px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--gray-200)' }} 
            alt="cover preview" 
            onError={e => e.target.src = 'https://placehold.co/120x80?text=No+Image'}
          />
          <div className="file-upload-btn">
            <Upload size={16} /> Upload New Cover Image
            <input type="file" accept="image/*" onChange={e => onImageUpload(e, globalIdx, 'blog')} />
          </div>
        </div>
      </div>
    </div>
  );
}
