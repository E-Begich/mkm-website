
import "../styles/HowWeWorks.css";

function HowWeWorks() {
  return (
    <section className="how-we-work" id="kako-radimo">
      <div className="section-heading">
        <div>
          <span className="eyebrow dark-eyebrow">
            <span className="eyebrow-line" />
            JEDNOSTAVNO I BEZ KOMPLICIRANJA
          </span>
          <h2>Od prvog upita do gotovog rada.</h2>
        </div>
      </div>

      <div className="steps-grid">
        <article className="step-item">
          <span className="step-number">01</span>
          <h3>Pošaljite upit</h3>
          <p>
            Recite nam što vam je potrebno i pošaljite fotografiju
            ako nam može pomoći da bolje razumijemo vaš upit.
          </p>
        </article>

        <article className="step-item">
          <span className="step-number">02</span>
          <h3>Dogovorimo detalje</h3>
          <p>
            Zajedno prolazimo kroz mogućnosti, odabir materijala
            i dogovor oko izvedbe.
          </p>
        </article>

        <article className="step-item">
          <span className="step-number">03</span>
          <h3>Realizacija</h3>
          <p>
            Nakon dogovora pristupamo izradi i poslu pristupamo
            s pažnjom posvećenom svakom detalju.
          </p>
        </article>
      </div>
    </section>
  );
}

export default HowWeWorks;
