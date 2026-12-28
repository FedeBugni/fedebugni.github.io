import tritticoDSK from "../assets/Trittico/SEMPO_HP_DSK_1480×700_Trittico.jpg";
import tritticoMBL from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_01.jpg";

import tritticoDSK1 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_01.jpg";
import tritticoDSK2 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_02.jpg";
import tritticoDSK3 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_03.jpg";

import tritticoMBL1 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_02.jpg";
import tritticoMBL2 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_03.jpg";
import tritticoMBL3 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_04.jpg";

import tritticoDSK4 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_04.jpg";
import tritticoDSK5 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_05.jpg";
import tritticoDSK6 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_06.jpg";

import tritticoMBL4 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_05.jpg";
import tritticoMBL5 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_06.jpg";
import tritticoMBL6 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_07.jpg";

import tritticoDSK7 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_07.jpg";
import tritticoDSK8 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_08.jpg";
import tritticoDSK9 from "../assets/Trittico/SEMPO_HP_DSK_480×700_Trittico_09.jpg";

import tritticoMBL7 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_08.jpg";
import tritticoMBL8 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_09.jpg";
import tritticoMBL9 from "../assets/Trittico/SEMPO_HP_MBL_730×800_Trittico_10.jpg";

import LazyImage from "../Components/LazyImage/LazyImage.jsx";

const Trittico = () => {
  return (
    <div className="container">
      <div className="testo">
        <div className="titolo">
          <h2>Trittico</h2>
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

      <div className="img1">
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL} />
          <LazyImage src={tritticoDSK} />
        </picture>
      </div>

      <div className="img3">
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL1} />
          <LazyImage src={tritticoDSK1} />
        </picture>
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL2} />
          <LazyImage src={tritticoDSK2} />
        </picture>
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL3} />
          <LazyImage src={tritticoDSK3} />
        </picture>
      </div>
      <div className="esposizione">
        <p>Inferno</p>
      </div>

      <div className="img3">
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL4} />
          <LazyImage src={tritticoDSK4} />
        </picture>
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL5} />
          <LazyImage src={tritticoDSK5} />
        </picture>
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL6} />
          <LazyImage src={tritticoDSK6} />
        </picture>
      </div>
      <div className="esposizione">
        <p>Purgatorio</p>
      </div>

      <div className="img3">
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL7} />
          <LazyImage src={tritticoDSK7} />
        </picture>
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL8} />
          <LazyImage src={tritticoDSK8} />
        </picture>
        <picture>
          <source media="(max-width: 730px)" srcSet={tritticoMBL9} />
          <LazyImage src={tritticoDSK9} />
        </picture>
      </div>
      <div className="esposizione">
        <p>Paradiso</p>
      </div>
    </div>
  );
};

export default Trittico;
