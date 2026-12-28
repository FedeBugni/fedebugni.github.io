import flussoDSK1 from "../assets/Flusso Oleografico/SEMPO_HP_DSK_1480×700_FlussoOleografico.jpg";
import flussoMBL1 from "../assets/Flusso Oleografico/SEMPO_HP_MBL_730×800_FlussoOleografico_01a.jpg";
import flusso1 from "../assets/Flusso Oleografico/SEMPO_HP_DSK_MBL_730×800_FlussoOleografico_01.jpg";
import flusso2 from "../assets/Flusso Oleografico/SEMPO_HP_DSK_MBL_730×800_FlussoOleografico_02.jpg";
import flusso3 from "../assets/Flusso Oleografico/SEMPO_HP_DSK_MBL_730×800_FlussoOleografico_03.jpg";
import flusso4 from "../assets/Flusso Oleografico/SEMPO_HP_DSK_MBL_730×800_FlussoOleografico_04.jpg";

import LazyImage from "../Components/LazyImage/LazyImage.jsx";

const FlussoOleografico = () => {
  return (
    <div className="container">
      <div className="testo">
        <div className="titolo">
          <h2>Flusso Oleografico</h2>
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
          <source media="(max-width: 730px)" srcSet={flussoMBL1} />
          <LazyImage src={flussoDSK1} />
        </picture>
      </div>

      <div className="img2">
        <div>
          <LazyImage src={flusso1} />
        </div>
        <div>
          <LazyImage src={flusso2} />
        </div>
      </div>

      <div className="img2">
        <div>
          <LazyImage src={flusso3} />
        </div>
        <div>
          <LazyImage src={flusso4} />
        </div>
      </div>
    </div>
  );
};

export default FlussoOleografico;
