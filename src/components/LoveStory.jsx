import { weddingConfig } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import storyHands from '../assets/photos/story-hands.webp';
import storyProfile from '../assets/photos/story-profile.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import './LoveStory.css';

function StoryChapter({ chapter }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <article
      className={`story-chapter ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <h3 className="story-chapter-title">
        <span className="story-heart" aria-hidden="true">♥</span>
        <span className="font-script">{chapter.title}</span>
      </h3>
      <p className="story-chapter-body">{chapter.body}</p>
    </article>
  );
}

export default function LoveStory() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const { loveStory } = weddingConfig;

  return (
    <section
      id="love-story"
      className={`story-voyage ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="story-voyage-inner">
        <p className="story-eyebrow font-display">OUR JOURNEY</p>
        <h2 className="story-heading font-script">Love Story</h2>

        {/* Overlapping Vintage Polaroid Pair */}
        <div className="story-polaroids">
          <figure className="polaroid polaroid--left">
            <div className="polaroid-frame">
              <img src={storyHands} alt="Genggaman tangan Hari dan Nisa" />
            </div>
          </figure>

          <figure className="polaroid polaroid--right">
            <div className="polaroid-frame">
              <img src={storyProfile} alt="Momen romantis Hari dan Nisa" />
            </div>
          </figure>

          <img src={floralCorner} alt="" className="story-floral-accent" aria-hidden="true" />
        </div>

        <div className="story-chapters">
          {loveStory.map((chapter) => (
            <StoryChapter key={chapter.title} chapter={chapter} />
          ))}
        </div>
      </div>
    </section>
  );
}
