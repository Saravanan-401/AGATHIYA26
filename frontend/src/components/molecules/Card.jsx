import React from 'react';
import styles from './Card.module.css';

export default function Card({
  children,
  imageSrc,
  imageAlt = 'Card Image',
  badgeText,
  badgeVariant = 'primary',
  title,
  subtitle,
  className = '',
  footer,
  ...props
}) {
  return (
    <div className={`${styles.card} ${className}`} {...props}>
      {imageSrc && (
        <div className={styles.imageWrapper}>
          {badgeText && (
            <span className={`${styles.badge} badge badge-${badgeVariant}`}>
              {badgeText}
            </span>
          )}
          <img src={imageSrc} alt={imageAlt} className={styles.image} />
        </div>
      )}
      
      <div className={styles.content}>
        {(title || subtitle) && (
          <div className={styles.header}>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
          </div>
        )}
        
        {children && <div className={styles.body}>{children}</div>}
      </div>

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
