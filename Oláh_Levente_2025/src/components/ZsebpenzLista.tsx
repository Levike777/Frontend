import { useState } from "react";
import type { ZsebpenzBejegyzes } from "./type";


interface Props {
  adatok: ZsebpenzBejegyzes[];
  megjelenes: "rendezettLista" | "rendezetlenLista";
  tema: "vilagos" | "sotet";
}

export default function ZsebpenzLista({ adatok, megjelenes, tema }: Props) {
  const [lista, setLista] = useState<ZsebpenzBejegyzes[]>(adatok);

  const [honap, setHonap] = useState("Január");
  const [osszeg, setOsszeg] = useState<number>(0);
  const [helye, setHelye] = useState<"számla" | "kézpénz">("számla");
  const [szerkesztIndex, setSzerkesztIndex] = useState<number | null>(null);

  const honapok = [
    "Január","Február","Március","Április",
    "Május","Június","Július","Augusztus",
    "Szeptember","Október","November","December"
  ];

  const handleHozzaadas = () => {
    if (!honap || osszeg <= 0) return;

    const ujBejegyzes: ZsebpenzBejegyzes = { honap, osszeg, helye };

    if (szerkesztIndex !== null) {
      const ujLista = [...lista];
      ujLista[szerkesztIndex] = ujBejegyzes;
      setLista(ujLista);
      setSzerkesztIndex(null);
    } else {
      setLista([...lista, ujBejegyzes]);
    }

    setOsszeg(0);
    setHelye("számla");
  };

  const handleTorles = (index: number) => {
    const ujLista = lista.filter((_, i) => i !== index);
    setLista(ujLista);
  };

  const handleModositas = (index: number) => {
    const bejegyzes = lista[index];
    setHonap(bejegyzes.honap);
    setOsszeg(bejegyzes.osszeg);
    setHelye(bejegyzes.helye);
    setSzerkesztIndex(index);
  };

  const ListaTag = megjelenes === "rendezettLista" ? "ol" : "ul";

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <select value={honap} onChange={(e) => setHonap(e.target.value)}>
          {honapok.map((h) => (
            <option key={h} value={h}>{h}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Összeg"
          value={osszeg}
          onChange={(e) => setOsszeg(Number(e.target.value))}
          style={{ marginLeft: "5px", marginRight: "5px", width: "100px" }}
        />

        <select value={helye} onChange={(e) => setHelye(e.target.value as "számla" | "kézpénz")}>
          <option value="számla">számla</option>
          <option value="kézpénz">kézpénz</option>
        </select>

        <button onClick={handleHozzaadas} style={{ marginLeft: "5px" }}>
          {szerkesztIndex !== null ? "Mentés" : "Felvétel"}
        </button>
      </div>

      <ListaTag
        style={{
          background: tema === "vilagos" ? "#ffffff" : "#000000",
          color: tema === "vilagos" ? "#000000" : "#ffffff",
          padding: "10px",
        }}
      >
        {lista.map((elem, i) => (
          <li key={i} style={{ marginBottom: "5px" }}>
            {elem.honap}: {elem.osszeg} Ft ({elem.helye}){" "}
            <button onClick={() => handleModositas(i)} style={{ marginLeft: "5px" }}>Módosítás</button>
            <button onClick={() => handleTorles(i)} style={{ marginLeft: "5px" }}>Törlés</button>
          </li>
        ))}
      </ListaTag>
    </div>
  );
}
