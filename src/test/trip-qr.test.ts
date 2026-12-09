import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { qrMatrix, qrSvg, tripLink } from "../lib/trip-qr";
describe("QR Code de viagem",()=>{
  const id="00000000-0000-4000-8000-000000000991";
  it("gera link permanente e matriz QR v6-L validada contra implementação de referência",()=>{
    const link=tripLink(id);
    expect(link).toBe("https://paranatour.com.br/?viagem="+id+"#agenda");
    const matrix=qrMatrix(link);
    expect(matrix.length).toBe(41);
    expect(matrix.every(row=>row.length===41)).toBe(true);
    const raw=matrix.flat().map(v=>v?"1":"0").join("");
    expect(createHash("sha256").update(raw).digest("hex")).toBe("e4be0f309b0c6289c6b0445fcbc55bdc66525272b5de7f028b2a8e8612e83ed5");
    expect(qrSvg(link)).toContain('viewBox="0 0 49 49"');
  });
  it("gera códigos diferentes para viagens diferentes",()=>{
    expect(qrSvg(tripLink(id))).not.toBe(qrSvg(tripLink("00000000-0000-4000-8000-000000000992")));
  });
});
