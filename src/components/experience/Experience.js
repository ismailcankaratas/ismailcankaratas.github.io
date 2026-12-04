import React from "react";
import "./experience.css";
import { BsFillPatchCheckFill } from "react-icons/bs";

const services = [
  {
    title: "Özel yazılım",
    text: "Web, mobil uygulamalar ve iç araçlar/paneller.",
  },
  {
    title: "Otomasyon & entegrasyon",
    text: "API entegrasyonları, belge/fatura işleme ve tekrarlı işlerin otomasyonu.",
  },
  {
    title: "AI asistanları",
    text: "Sesli/yazılı asistanlar ve şirket dokümanlarıyla çalışan RAG asistanlar.",
  },
  {
    title: "AI eğitimi & yol haritası",
    text: "Ekip eğitimi ve \"AI nerede işe yarar\" analizi.",
  },
];

const steps = [
  {
    title: "1. Ön görüşme",
    text: "Ücretsiz 30 dakikalık tanışma görüşmesi.",
  },
  {
    title: "2. Teklif",
    text: "Kapsam ve sabit fiyatlı teklif.",
  },
  {
    title: "3. Geliştirme",
    text: "Haftalık görünür ilerleme.",
  },
  {
    title: "4. Teslim",
    text: "Teslim ve sonrasında destek.",
  },
];

function Card({ heading, items }) {
  return (
    <div>
      <h3>{heading}</h3>
      <div className="experience__content experience__content--single">
        {items.map(({ title, text }) => (
          <article className="experience__details" key={title}>
            <BsFillPatchCheckFill className="icon" />
            <div>
              <h4>{title}</h4>
              <small className="text-light">{text}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Experience({ id, navKey, observerRefs }) {
  return (
    <section id={id} ref={(el) => (observerRefs.current[navKey] = el)}>
      <h5>Neler Yapıyorum?</h5>
      <h2>Hizmetler</h2>

      <div className="container experience__container">
        <Card heading="Hizmetler" items={services} />
        <Card heading="Nasıl çalışırım" items={steps} />
      </div>
    </section>
  );
}
