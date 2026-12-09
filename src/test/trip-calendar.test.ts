import { describe,it,expect } from "vitest";
import { tripCalendar } from "../lib/trip-calendar";
const trip={id:"abc",title:"Maringá, Paraná",destination:"PR; Brasil",description:"Compras\nSegunda linha",start_date:"2026-12-28",end_date:"2026-12-29"};
describe("Trip calendar",()=>{
 it("includes the last day of the trip and uses a stable UID",()=>{const s=tripCalendar(trip,new Date("2026-12-09T12:00:00Z"));expect(s).toContain("DTSTART;VALUE=DATE:20261228");expect(s).toContain("DTEND;VALUE=DATE:20261230");expect(s).toContain("UID:abc@paranatour.com.br");expect(s).toContain("DTSTAMP:20261209T120000Z")});
 it("escapes punctuation and line breaks",()=>{const s=tripCalendar(trip);expect(s).toContain("Maringá\\, Paraná");expect(s).toContain("PR\\; Brasil");expect(s).toContain("Compras\\nSegunda linha");expect(s.replaceAll("\r\n ","")).toContain("Este lembrete não é uma reserva.")});
 it("handles month and year boundaries and folds UTF-8 lines",()=>{const s=tripCalendar({...trip,end_date:"2026-12-31",description:"ç".repeat(120)});expect(s).toContain("DTEND;VALUE=DATE:20270101");expect(s.split("\r\n").every(l=>new TextEncoder().encode(l).length<=75)).toBe(true)});
});
