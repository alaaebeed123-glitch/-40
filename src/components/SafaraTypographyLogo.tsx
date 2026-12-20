import React from 'react';

interface SafaraLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  taglineText?: string;
  showBadge?: boolean;
  interactive?: boolean;
  instanceId?: string;
}

/**
 * SafaraLogo - الشعار الرسمي المتكامل لمنصة "مَعَ السَّفَرَة"
 * يستخدم الأصل الشفاف المطابق تماماً للشعار المرجعي (الكتاب المفتوح + خط Zain 900 الأبيض
 * + علامات التشكيل الذهبية #F59E0B بمواضعها الدقيقة).
 */
export const SafaraLogo: React.FC<SafaraLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
  taglineText = 'الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ',
  showBadge = false,
  interactive = true,
  instanceId = 'safara-header-brand-logo',
}) => {
  return (
    <div
      className={`safara-brand-container size-${size} ${interactive ? 'is-interactive' : ''} ${className}`}
      id={instanceId}
      title="منصة مَعَ السَّفَرَة التعليمية"
      dir="rtl"
    >
      <div className="safara-brand-column">
        <div className="safara-brand-inner">
          <img
            src="/assets/images/safara-logo-white.png"
            alt="مَعَ السَّفَرَة"
            width={429}
            height={99}
            className="safara-brand-logo-img"
            draggable={false}
            decoding="async"
          />

          {/* Optional Verified Quality Badge */}
          {showBadge && (
            <span className="safara-brand-badge" title="الإصدار الرسمي المعتمد">
              الْمُعْتَمَدَة
            </span>
          )}
        </div>

        {/* Sub-brand Tagline (if enabled) */}
        {showTagline && (
          <div className="safara-brand-tagline" aria-hidden="true">
            <span className="tagline-bullet">✦</span>
            <span className="tagline-text">{taglineText}</span>
            <span className="tagline-bullet">✦</span>
          </div>
        )}
      </div>
    </div>
  );
};

export const SafaraTypographyLogo = SafaraLogo;
export const TalaqaTypographyLogo = SafaraLogo;
export default SafaraLogo;
