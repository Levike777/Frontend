import { useState } from "react";
import ZsebpenzLista from "./components/ZsebpenzLista";
import ZsebpenzStatisztika from "./components/ZsebpenzStatisztika";
import type { ZsebpenzBejegyzes } from "./components/type";

const zsebpenz: ZsebpenzBejegyzes[] = [
  { honap: "Január", osszeg: 100000, helye: "számla" },
  { honap: "Február", osszeg: 80000, helye: "kézpénz" },
  { honap: "Március", osszeg: 120000, helye: "számla" },
  { honap: "Április", osszeg: 90000, helye: "kézpénz" },
];

export default function App() {
  const [tema, setTema] = useState<"vilagos" | "sotet">("vilagos");

  return (
    <div style={{ fontFamily: "Arial", margin: "20px" }}>
      <h1>Zsebpénz 2025</h1>

      <button onClick={() => setTema("vilagos")} style={{ marginRight: "10px" }}>
        Világos
      </button>
      <button onClick={() => setTema("sotet")}>Sötét</button>

      <ZsebpenzLista adatok={zsebpenz} megjelenes="rendezettLista" tema={tema} />
      <hr />
      <ZsebpenzStatisztika bejegyzesek={zsebpenz} />
    </div>
  );
}
