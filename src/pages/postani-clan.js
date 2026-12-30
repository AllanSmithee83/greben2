import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/SEO"
import qrCode from "../images/NBSIPSQR.png.jpg"

const PostaniClan = () => {
  return (
    <Layout>
      <SEO title="Učlanjenje | PK Greben" />

      <style>{`
        :root {
          --primary: #1f4d36;
          --secondary: #f3f6f4;
          --accent: #2f7d57;
          --text: #1c1c1c;
          --muted: #666;
          --border: #dcdcdc;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
            Roboto, Helvetica, Arial, sans-serif;
          color: var(--text);
          background: var(--secondary);
          line-height: 1.6;
        }

        .container {
          width: 100%;
          max-width: 900px;
          margin: 40px auto;
          padding: 0 20px;
        }

        h1 {
          font-size: 2.2rem;
          color: var(--primary);
          margin-bottom: 10px;
          line-height: 1.25;
        }

        h2 {
          font-size: 1.6rem;
          color: var(--primary);
          margin-top: 50px;
          margin-bottom: 15px;
        }

        h3 {
          font-size: 1.1rem;
          margin: 0 0 5px;
          color: var(--accent);
        }

        p {
          margin: 0 0 12px;
        }

        .card {
          background: #fff;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
          margin-top: 25px;
          min-width: 0;
        }

        .steps {
          display: grid;
          gap: 20px;
        }

        .step {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          min-width: 0;
        }

        .step-number {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--primary);
          color: #fff;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .step > div:last-child {
          min-width: 0;
        }

        .note {
          background: #f9faf9;
          border-left: 4px solid var(--accent);
          padding: 15px 18px;
          margin-top: 15px;
          border-radius: 6px;
          color: var(--muted);
        }

        ul {
          margin: 10px 0 0 18px;
          padding: 0;
        }

        li {
          margin-bottom: 8px;
        }

        .uplatnica {
          width: 100%;
          max-width: 600px;
          background: #fff;
          padding: 20px;
          border: 2px solid #000;
          border-radius: 4px;
          box-shadow: 2px 2px 8px rgba(0,0,0,0.1);
          margin: 0 auto;
        }

        .uplatnica h2 {
          text-align: center;
          margin-top: 0;
          margin-bottom: 20px;
          font-size: 22px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .payment-row {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid #000;
          padding: 8px 0;
          gap: 10px;
        }

        .payment-row:last-child {
          border-bottom: none;
        }

        .label {
          font-weight: bold;
          width: 180px;
          flex-shrink: 0;
        }

        .value {
          flex: 1;
          min-width: 0;
          text-align: left;
          padding-left: 10px;
          overflow-wrap: anywhere;
        }

        .payment-row:nth-child(odd) {
          background: #f9f9f9;
        }

        .uplatnica .value {
          min-height: 18px;
        }

        .qr-code-container {
          text-align: center;
          margin: 30px auto 0;
        }

        .qr-code-image {
          display: block;
          width: 250px;
          max-width: 100%;
          height: auto;
          margin: 0 auto;
        }

        .qr-code-container p {
          margin-top: 12px;
          color: var(--muted);
          font-size: 14px;
        }

        /* TABLET */
        @media (max-width: 768px) {
          .container {
            margin: 30px auto;
            padding: 0 16px;
          }

          h1 {
            font-size: 1.9rem;
          }

          h2 {
            font-size: 1.4rem;
            margin-top: 35px;
          }

          .card {
            padding: 20px;
            margin-top: 20px;
          }

          .uplatnica {
            padding: 16px;
          }
        }

        /* MOBILE */
        @media (max-width: 480px) {
          .container {
            margin: 20px auto;
            padding: 0 12px;
          }

          h1 {
            font-size: 1.65rem;
          }

          h2 {
            font-size: 1.3rem;
            margin-top: 30px;
            margin-bottom: 12px;
          }

          h3 {
            font-size: 1rem;
          }

          p {
            font-size: 14px;
          }

          .card {
            padding: 16px;
            margin-top: 16px;
            border-radius: 10px;
          }

          .steps {
            gap: 18px;
          }

          .step {
            gap: 12px;
          }

          .step-number {
            width: 32px;
            height: 32px;
            font-size: 14px;
          }

          ul {
            margin-left: 18px;
          }

          li {
            font-size: 14px;
          }

          .uplatnica {
            padding: 12px;
            border-width: 1px;
          }

          .uplatnica h2 {
            font-size: 17px;
            margin-bottom: 14px;
          }

          .payment-row {
            gap: 6px;
            padding: 9px 4px;
            font-size: 13px;
          }

          .label {
            width: 38%;
            font-size: 12px;
          }

          .value {
            padding-left: 4px;
            font-size: 12px;
            overflow-wrap: anywhere;
          }

          .qr-code-container {
            margin-top: 24px;
          }

          .qr-code-image {
            width: 220px;
          }

          .qr-code-container p {
            font-size: 13px;
          }
        }

        /* SMALL MOBILE */
        @media (max-width: 360px) {
          .container {
            padding: 0 10px;
          }

          .card {
            padding: 12px;
          }

          .uplatnica {
            padding: 9px;
          }

          .payment-row {
            font-size: 12px;
          }

          .label,
          .value {
            font-size: 11px;
          }

          .qr-code-image {
            width: 200px;
          }
        }
      `}</style>

      <div className="container">
        <h1>Postanite član PK Greben</h1>

        <p>
          Pridružite se Planinarskom Klubu Greben i postanite deo
          planinarske zajednice u Srbiji.
        </p>

        <div className="card">
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div>
                <h3>Preuzmite i popunite formular</h3>
                <a
                  href="https://pss.rs/wp-content/uploads/2019/01/obrazac-4-karton-clana.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  -Obrazac-
                </a>
                <p>
                  Formular popunite koristeći ćirilicu ili latinicu sa svim
                  pripadajućim slovima (đ, ž, ć, č, dž, š).
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <div>
                <h3>Pošaljite popunjen formular</h3>
                <p>
                  Formular poslati na adresu:
                  <strong> uclanjenje.pk.greben@gmail.com</strong>
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <div>
                <h3>Izvršite uplatu za učlanjenje</h3>
                <p>Detaljne instrukcije za uplatu nalaze se ispod.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">4</div>
              <div>
                <h3>Preuzmite člansku karticu</h3>
                <p>
                  Člansku karticu možete preuzeti sredom od
                  <strong> 20.00 do 21.00 h</strong> u prostorijama kluba.
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2>Napomene</h2>

        <div className="card">
          <ul>
            <li>
              Članarina za 2027. godinu iznosi <b>2.500 dinara,
              1.200 dinara za mlađe od 18 godina. Za nove članove (+300
              dinara) za karticu</b>.
            </li>
            <li>
              Novi članovi plaćaju i <b>jednokratnu naknadu od 200 dinara</b>.
            </li>
            <li>
              Člansku karticu možete preuzeti najkasnije do kraja kalendarske godine.
            </li>
            <li>
              Karticu vam može doneti vodič na planinarsku akciju.
            </li>
            <li>
              Proceduru možete obaviti lično sredom od 20.00 do 21.00 h.
            </li>
            <li>
              PK Greben ne snosi nikakvu odgovornost za članske kartice i markice
              koje nisu preuzete od članova u toku tekuće godine, niti je u obavezi
              da iste naknadno izdaje, čuva ili nadoknađuje.
            </li>
          </ul>
        </div>

        <h2>Instrukcije za uplatu</h2>

        <div className="card">
          <div className="uplatnica">
            <h2>Uplatnica</h2>

            <div className="payment-row">
              <div className="label">Uplatilac</div>
              <div className="value"></div>
            </div>

            <div className="payment-row">
              <div className="label">Svrha uplate</div>
              <div className="value">Članarina za 2027 godinu</div>
            </div>

            <div className="payment-row">
              <div className="label">Primalac</div>
              <div className="value">
                PK Greben, Kralja Petra I 175, 11400 Mladenovac
              </div>
            </div>

            <div className="payment-row">
              <div className="label">Šifra plaćanja</div>
              <div className="value">289</div>
            </div>

            <div className="payment-row">
              <div className="label">Valuta</div>
              <div className="value">RSD</div>
            </div>

            <div className="payment-row">
              <div className="label">Iznos</div>
              <div className="value">
                2.500 (odrasli) / 1.200 (deca ispod 18)
              </div>
            </div>

            <div className="payment-row">
              <div className="label">Račun primaoca</div>
              <div className="value">160-0000000374878-60</div>
            </div>

            <div className="payment-row">
              <div className="label">Model</div>
              <div className="value"></div>
            </div>

            <div className="payment-row">
              <div className="label">Poziv na broj</div>
              <div className="value"></div>
            </div>
          </div>

          <div className="qr-code-container">
            <img
              src={qrCode}
              alt="NBS IPS QR kod za uplatu članarine"
              className="qr-code-image"
            />
            <p>
              Skenirajte IPS QR kod za brzo i jednostavno plaćanje.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default PostaniClan
