
import "../styles/Services.css";

import { ArrowRight } from "lucide-react";

function Services() {
  return (
    <section className="services" id="usluge">
      <div className="section-heading">
        <div>
          <span className="eyebrow dark-eyebrow">
            <span className="eyebrow-line" />
            ŠTO RADIMO
          </span>
          <h2>Nov izgled. Isti karakter.</h2>
        </div>
      </div>

      <div className="service-grid">
        <article className="service-card">
          <span className="service-number">01</span>
          <h3>Auto interijeri</h3>
          <p>
            Uređenje i obnova automobilskih sjedala, vrata, krovnih obloga
            i drugih dijelova interijera.
          </p>
          <a href="#kontakt" aria-label="Upit za auto interijere">
            <ArrowRight />
          </a>
        </article>

        <article className="service-card">
          <span className="service-number">02</span>
          <h3>Presvlačenje volana</h3>
          <p>
            Obnova i presvlačenje volana uz pažnju posvećenu svakom detalju.
          </p>
          <a href="#kontakt" aria-label="Upit za presvlačenje volana">
            <ArrowRight />
          </a>
        </article>

        <article className="service-card">
          <span className="service-number">03</span>
          <h3>Auto tepisi i presvlake</h3>
          <p>
            Izrada auto tepiha i presvlaka prilagođenih modelu vozila.
          </p>
          <a href="#kontakt" aria-label="Upit za auto tepihe i presvlake">
            <ArrowRight />
          </a>
        </article>

        <article className="service-card">
          <span className="service-number">04</span>
          <h3>Moto program</h3>
          <p>
            Presvlačenje i obnova sjedala te tapetarski radovi za motocikle.
          </p>
          <a href="#kontakt" aria-label="Upit za moto program">
            <ArrowRight />
          </a>
        </article>

        <article className="service-card">
          <span className="service-number">05</span>
          <h3>Nautički interijeri</h3>
          <p>
            Tapeciranje i uređenje interijera plovila, uz odabir materijala
            prilagođenih namjeni.
          </p>
          <a href="#kontakt" aria-label="Upit za nautičke interijere">
            <ArrowRight />
          </a>
        </article>

        <article className="service-card">
          <span className="service-number">06</span>
          <h3>Popravci i obnova</h3>
          <p>
            Popravci i obnova oštećenih tapeciranih dijelova automobilskih,
            moto i nautičkih interijera.
          </p>
          <a href="#kontakt" aria-label="Upit za popravke i obnovu">
            <ArrowRight />
          </a>
        </article>
      </div>
    </section>
  );
}

export default Services;
