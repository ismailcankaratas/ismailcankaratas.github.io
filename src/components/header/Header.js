import React from "react";
import "./header.css";
import CTA from "./CTA";
import ME from "../../assets/ismailcankaratas.jpeg";
import HeaderSocials from "./HeaderSocials";
export default function Header({ id, navKey, observerRefs }) {
  return (
    <header id={id} ref={(el) => (observerRefs.current[navKey] = el)}>
      <div className="container header__container">
        <h5>İsmail Can Karataş</h5>
        <h1>Yazılım &amp; Yapay Zekâ Danışmanı</h1>
        <h5 className="text-light">
          Şirketinizin yazılım ve yapay zekâ ihtiyacını uçtan uca çözüyorum.
          Tam zamanlı işe alım yerine proje bazlı, sözleşmeli destek.
        </h5>
        <CTA />
        <HeaderSocials />
        <div className="me">
          <img src={ME} alt="" />
        </div>

        <a href="#contact" className="scroll__down">
          Aşağı Kaydır
        </a>
      </div>
    </header>
  );
}
