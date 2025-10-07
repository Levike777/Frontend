import type { ZsebpenzBejegyzes } from "./type";

interface Props {
  bejegyzesek: ZsebpenzBejegyzes[];
}

export default function ZsebpenzStatisztika({ bejegyzesek }: Props) {
  let szamla = 0;
  let keszpenz = 0;

  for (let i = 0; i < bejegyzesek.length; i++) {
    if (bejegyzesek[i].helye === "számla") {
      szamla += bejegyzesek[i].osszeg;
    } else {
      keszpenz += bejegyzesek[i].osszeg;
    }
  }

  return (
    <p>
      Önnek <strong>{szamla}</strong> forintja van a számláján,{" "}
      <strong>{keszpenz}</strong> forintja pedig készpénzben!
    </p>
  );
}
