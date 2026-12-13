import floralWreath from '../assets/voyage/floral-wreath-frame.webp';
import './FloralPortrait.css';

/**
 * Circular solo portrait framed inside a vintage blush-amber-indigo floral wreath & gold ring.
 */
export default function FloralPortrait({
  src,
  alt,
  size = 'md',
  mirrorFrame = false,
  objectPosition = 'center 18%',
  className = '',
}) {
  return (
    <div className={`floral-portrait floral-portrait--${size} ${className}`.trim()}>
      <div className="floral-portrait-mask">
        <img
          src={src}
          alt={alt}
          className="floral-portrait-photo"
          style={{ objectPosition }}
        />
      </div>
      <img
        src={floralWreath}
        alt=""
        className={`floral-portrait-wreath ${mirrorFrame ? 'is-mirrored' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
}
