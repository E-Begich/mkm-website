import "../styles/Intro.css";

import { ArrowRight, Star } from "lucide-react";

function Intro() {
  return (
    <section className="intro" id="o-nama">
      <div className="intro-label">
        <span className="eyebrow-line" />
        <span>O NAMA</span>
      </div>

      <div className="intro-content">
        <h2>
          Iskustvo od 2007.
          <br />
          <span>Nova priča za svaki komad.</span>
        </h2>

        <p>
          MKM je tapetarska radionica iz Rijeke koja od 2007. godine
          spaja iskustvo, znanje i preciznost u izradi tapetarskih radova.
          Bavimo se uređenjem interijera vozila, plovila i motocikala te
          izradom auto presvlaka i tepiha.
        </p>
        <p>
          Vjerujemo da svaki interijer zaslužuje pažnju. Zato svakom
          projektu pristupamo individualno, vodeći računa o željama klijenata,
          odabiru materijala i svakom detalju izrade.
        </p>
        <p>
          Bilo da je riječ o osvježavanju unutrašnjosti automobila,
          uređenju interijera plovila ili motocikla, odnosno izradi auto
          presvlaka po mjeri, cilj nam je ponuditi rješenje koje spaja funkcionalnost,
          estetiku i dugotrajnost.
        </p>
        <p>
          Kroz godine rada stekli smo iskustvo na različitim vrstama
          tapetarskih projekata, a svakom novom zadatku pristupamo s
          jednakom posvećenošću, od prve ideje do završne izrade.
        </p>
        <div className="intro-rating">
          <strong>4,8</strong>

          <div className="intro-rating-info">
            <div className="intro-stars">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={17} fill="currentColor" />
              ))}
            </div>

            <span>Na temelju 64 Google recenzije</span>
          </div>
        </div>

        <p className="intro-rating-message">
          Povjerenje naših klijenata naša je najveća vrijednost.
        </p>
        <a href="#usluge" className="text-link">
          Saznajte više o našim uslugama <ArrowRight size={17} />
        </a>
      </div>

      <div className="intro-decoration">
        <img
          src={`${import.meta.env.BASE_URL}images/logo.png`}
          alt="MKM – tapetarska radionica"
          className="intro-logo"
        />
      </div>
    </section>
  );
}

export default Intro;
