import React from "react";
import "./about.css";
import ME from "../../assets/İsmailCan.jpeg";
import { FaAward } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";

export default function About({ id, navKey, observerRefs }) {
  return (
    <section id={id} ref={(el) => (observerRefs.current[navKey] = el)}>
      <h5>Tanımak</h5>
      <h2>Hakkımda</h2>
      <div className="container about__container">
        <div className="about__me">
          <img src={ME} alt="Hakkımda Resim" />
        </div>
        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Çalışma Biçimi</h5>
              <small>Proje bazlı</small>
            </article>
            <article className="about__card">
              <FiUser className="about__icon" />
              <h5>Kapsam</h5>
              <small>Uçtan uca</small>
            </article>
            <article className="about__card">
              <VscFolderLibrary className="about__icon" />
              <h5>Ön Görüşme</h5>
              <small>Ücretsiz</small>
            </article>
          </div>
          <p>
            Bağımsız bir <strong>yazılım ve yapay zekâ danışmanıyım</strong>.
            Web ve mobil uygulamalardan iç araçlara, entegrasyonlardan yapay
            zekâ asistanlarına kadar şirketlerin ihtiyaç duyduğu çözümleri
            tasarlıyor, geliştiriyor ve teslim ediyorum.
          </p>
          <p>
            Ekip kurmak ya da tam zamanlı biri almak yerine, ihtiyacınız olan
            işi <strong>proje bazlı ve sözleşmeli</strong> olarak üstleniyorum.{" "}
            <strong>React</strong>, <strong>Node.js</strong> ve{" "}
            <strong>Python</strong> ile çalışıyor, sesli ve yazılı yapay zekâ
            asistanları geliştiriyorum.
          </p>
          <a href="#contact" className="btn btn-primary">
            Ücretsiz ön görüşme
          </a>
        </div>
      </div>
    </section>
  );
}
