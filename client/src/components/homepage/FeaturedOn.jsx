import instagram from '../../assets/featured/instagram.svg';
import moonbeam from '../../assets/featured/moonbeam.svg';
import celestialLens from '../../assets/featured/celestial-lens.svg';
import starwave from '../../assets/featured/starwave.svg';

const outlets = [
  { image: instagram, label: 'Instagram' },
  { image: moonbeam, label: 'Moonbeam 24 (demo logo)' },
  { image: celestialLens, label: 'Celestial Lens (demo logo)' },
  { image: starwave, label: 'Starwave TV (demo logo)' },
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
