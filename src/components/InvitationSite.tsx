import './InvitationSite.css';
import MantraSlide from './slides/MantraSlide';
import CoupleSlide from './slides/CoupleSlide';
import DateTimeSlide from './slides/DateTimeSlide';
import VenueSlide from './slides/VenueSlide';
import FamilySlide from './slides/FamilySlide';
import CountdownSlide from './slides/CountdownSlide';
import BlessingsSlide from './slides/BlessingsSlide';

const slides = [
  { key: 'mantra', bg: '/images/slides/slide-0-ganesha-large.png', Content: MantraSlide },
  { key: 'couple', bg: '/images/slides/slide-1.webp', Content: CoupleSlide },
  { key: 'datetime', bg: '/images/slides/slide-2.webp', Content: DateTimeSlide },
  { key: 'venue', bg: '/images/slides/slide-3.webp', Content: VenueSlide },
  { key: 'family', bg: '/images/slides/slide-4.webp', Content: FamilySlide },
  { key: 'countdown', bg: '/images/slides/slide-5-countdown.png', Content: CountdownSlide },
  { key: 'blessings', Content: BlessingsSlide },
];

function InvitationSite() {
  return (
    <div className="invitation-site">
      {slides.map(({ key, bg, Content }) => (
        <section key={key} className="slide" style={{ backgroundImage: bg ? `url(${bg})` : undefined }}>
          <div className="slide-content">
            <Content />
          </div>
        </section>
      ))}
    </div>
  );
}

export default InvitationSite;
