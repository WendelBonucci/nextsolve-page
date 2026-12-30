"use client";
import Image from "next/image";
import { useState } from "react";
import { projects } from "./site";
export default function Portfolio({ preview = false }: { preview?: boolean }) {
  const [category, select] = useState("Todos");
  return (
    <>
      {!preview && (
        <div className="filters">
          {["Todos", "Gestão", "Loja virtual", "Institucional"].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => select(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="portfolio">
        {projects
          .slice(0, preview ? 2 : projects.length)
          .filter((p) => category === "Todos" || p[1] === category)
          .map(([name, type, img, copy, url]) => (
            <article key={name}>
              <div className="screen">
                <Image
                  src={`/projects/${img}.png`}
                  alt={`Interface de ${name}`}
                  fill
                  sizes="(max-width:760px) 94vw, 560px"
                />
              </div>
              <small>{type}</small>
              <h3>{name}</h3>
              <p>{copy}</p>
              {url ? (
                <a className="more" href={url} target="_blank" rel="noreferrer">
                  Visitar projeto ↗
                </a>
              ) : (
                <p>Projeto de arquivo</p>
              )}
            </article>
          ))}
      </div>
    </>
  );
}
