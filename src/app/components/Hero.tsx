"use client";

import "./Hero.css"; 

export function Hero() {


  return (
    <section className="hero-section">
      <div className="hero-text">
        <h1 className="hero-title">Mais que café,</h1>
        <h2 className="hero-subtitle">um momento só seu</h2>
        <p className="hero-phrase">
          COFFEE SHOP!!
        </p>
        <p className="hero-description">
          Um espaço onde o aroma do café se mistura com aconchego, cada xícara é um convite 
          a pausar a correria e aproveitar pequenos prazeres do dia.
        </p>
      </div>

      <div className="custom-image-container">
        <img src="/logo.png" alt="bolo" />
      </div>
    </section>
  );
}
