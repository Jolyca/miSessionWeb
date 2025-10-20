"use client";
import "./ClientPage.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP, SplitText, ScrambleTextPlugin);

const ClientPage = ({ images, titre, description }) => {
  const imgRef = useRef();
  const titreRef = useRef();
  const descRef = useRef();

  const [isStarted, setIsStarted] = useState(false);

  return (
    <div className="ProjetPage">
      <div className="projet_img" ref={imgRef}>
        <div className="galerie">
          {images.map(({url}, i) => (
          <img key={i} src={url} alt={`Photo de ${titre}`} />
          ))}
        </div>
      </div>
      <div className="info">
      <h1 className="projet_titre" ref={titreRef}>{titre}</h1>
      <p className="description" ref={descRef}>{description}</p>
      </div>
    </div>
  );
};

export default ClientPage;
