import BgImage from '@/src/assets/how-it-works/career-section-waves.svg';

const ExpandCareer = () => {
  return (
    <section
      id="learnMore"
      className="py-[100px] text-center text-white"
      style={{
        backgroundImage: `url(${BgImage.src})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#C72E45',
        backgroundAttachment: 'fixed',
      }}>
      <div className="container">
        <div className="flex justify-center">
          <div className="md:w-2/3">
            <h2 className="font-heading text-[clamp(2.429rem,0.526vw+2.316rem,2.857rem)] font-bold">
              Expand Your Career Potential with THREADWIRE
            </h2>
            <p className="mt-5 text-[clamp(1.143rem,0.351vw+1.068rem,1.429rem)] font-light">
              Discover how easy it is to get connected with collaborators
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpandCareer;