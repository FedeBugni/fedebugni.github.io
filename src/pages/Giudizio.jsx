import giudizioDSK from "../assets/Giudizio/SEMPO_HP_DSK_1480×700_Giudizio.jpg";
import giudizioMBL from "../assets/Giudizio/SEMPO_HP_MBL_730×800_Giudizio_01a.jpg";
import giudizio1 from "../assets/Giudizio/SEMPO_HP_DSK_MBL_730×800_Giudizio_01.jpg";
import giudizio2 from "../assets/Giudizio/SEMPO_HP_DSK_MBL_730×800_Giudizio_02.jpg";
import giudizio3 from "../assets/Giudizio/SEMPO_HP_DSK_MBL_730×800_Giudizio_03.jpg";
import giudizio4 from "../assets/Giudizio/SEMPO_HP_DSK_MBL_730×800_Giudizio_04.jpg";
import LazyImage from "../Components/LazyImage/LazyImage.jsx";

const Giudizio = () => {
  return (
    <div className="container">
      <div className="testo">
        <div className="titolo">
          <h2>Giudizio</h2>
          <p>Cascina Cappuccina - Melegnano</p>
        </div>
        <div className="descrizione">
          <p>
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. It is a
            long established fact that a reader will be distracted by the
            readable content of a page when looking at its layout. It is a long
            established fact that a reader will be distracted by the readable
            content of a page when looking at its layout.
          </p>
        </div>
      </div>

      <div className="video">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/s3U7_M2PswU?si=GFYFtcjF-hvOO47H&controls=0&showinfo=0&rel=0&modestbranding=1&autoplay=1"
          allow="autoplay"
          frameBorder="0"
        ></iframe>
      </div>

      <div className="img1">
        <picture>
          <source media="(max-width: 730px)" srcSet={giudizioMBL} />
          <LazyImage src={giudizioDSK} alt="giudizio" />
        </picture>
      </div>
      <div className="img2">
        <div>
          <LazyImage src={giudizio1} alt="giudizio" />
        </div>
        <div>
          <LazyImage src={giudizio2} alt="giudizio" />
        </div>
      </div>
      <div className="img2">
        <div>
          <LazyImage src={giudizio3} alt="giudizio" />
        </div>
        <div>
          <LazyImage src={giudizio4} alt="giudizio" />
        </div>
      </div>
    </div>
  );
};

export default Giudizio;
