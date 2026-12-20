import instagram from '../../assets/featured/instagram.svg';
import msme from '../../assets/featured/MSME.png';
import toi from '../../assets/featured/toi-logo.avif';
import starwave from '../../assets/featured/ISO.png';
import google from '../../assets/featured/Google.png';
import skill from '../../assets/featured/Skill-india.png';

const outlets = [
  { image: instagram, label: 'Instagram' },
  { image: msme, label: 'MSME' },
  { image: toi, label: 'Times of India' },
  { image: starwave, label: 'ISO' },
  { image: google, label: 'Google' },
  { image: Skill, label: 'Skill India' },
];

const LogoList = ({ duplicate }) => (
  <ul className="press-strip-list" aria-hidden={duplicate || undefined}>
    {outlets.map(({ image, label }) => (
      <li key={label} className="press-strip-mark">
        <img src={image} alt={duplicate ? '' : label} width="76" height="56" draggable="false" />
      </li>
    ))}
  </ul>
);

const FeaturedOn = () => (
  <section aria-labelledby="featured-on-heading" className="press-strip relative z-10 mb-10 w-full md:mb-12">
    <h2 id="featured-on-heading" className="press-strip-title font-['Cinzel']">Featured On</h2>
    <div className="press-strip-window" role="group" aria-label="Featured logos" tabIndex={0}>
      <div className="press-strip-track">
        {[0, 1, 2, 3].map((copy) => <LogoList key={copy} duplicate={copy !== 0} />)}
      </div>
    </div>
  </section>
);

export default FeaturedOn;
