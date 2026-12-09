import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { initialBrands, malls, filterBrands, whatsapp, brandMessage } from "../lib/catalog";
afterEach(()=>{cleanup();localStorage.clear();window.history.replaceState(null,"","/");vi.unstubAllEnvs();vi.unstubAllGlobals();vi.resetModules()});
describe("Directory data",()=>{
 it("all listings have unique IDs, real mall references and safe commercial contact formats",()=>{
  expect(initialBrands.length).toBeGreaterThanOrEqual(70);
  expect(new Set(initialBrands.map(b=>b.id)).size).toBe(initialBrands.length);
  for(const b of initialBrands){
   expect(malls.some(m=>m.id===b.mallId)).toBe(true);
   if(b.whatsapp)expect(b.whatsapp).toMatch(/^55\d{10,11}$/);
   if(b.instagram)expect(b.instagram).toMatch(/^https:\/\/(www\.)?instagram\.com\//);
   if(b.website)expect(b.website).toMatch(/^https:\/\//);
  }
 });
 it("combines search, mall, segment and direct-contact filters",()=>{
  expect(filterBrands(initialBrands,"moca de pano","pmp","Feminina",true).map(b=>b.id)).toEqual(["moca-de-pano"]);
  expect(filterBrands(initialBrands,"","pmp","Fitness",true).map(b=>b.name)).toContain("Reccorpus");
  expect(filterBrands(initialBrands,"not-a-brand","","",false)).toHaveLength(0);
 });
 it("formats a safe WhatsApp link with the correct selected brand",()=>{
  const b=initialBrands.find(x=>x.id==="cool-hit")!;
  expect(whatsapp(b.whatsapp,brandMessage(b))).toContain("https://wa.me/5544999120565?text=");
  expect(decodeURIComponent(whatsapp(b.whatsapp,brandMessage(b)))).toContain("Cool Hit");
 });
});
async function publicCatalog(){
 vi.stubEnv("VITE_SUPABASE_URL","");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","");vi.stubEnv("VITE_SUPABASE_ANON_KEY","");
 const {Catalog}=await import("../components/catalog");render(<Catalog/>);
}
describe("Public catalogue",()=>{
 it("opens the shopping, filters its stores and clears the selection",async()=>{
  await publicCatalog();
  fireEvent.click(screen.getByRole("button",{name:"Explorar Paraná Moda Park Maringá"}));
  expect(screen.getByRole("heading",{name:"Galeria de experiências"})).toBeInTheDocument();
  expect(screen.getByLabelText("Shopping")).toHaveValue("pmp");
  fireEvent.change(screen.getByLabelText("Segmento"),{target:{value:"Fitness"}});
  expect(screen.getByRole("heading",{name:"Reccorpus"})).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Limpar filtros"}));
  expect(screen.getByLabelText("Shopping")).toHaveValue("");
 });
 it("opens a brand detail and saves a favorite locally",async()=>{
  await publicCatalog();
  fireEvent.change(screen.getByLabelText("Buscar marcas"),{target:{value:"moca de pano"}});
  fireEvent.change(screen.getByLabelText("Shopping"),{target:{value:"pmp"}});
  fireEvent.click(screen.getByRole("button",{name:"Favoritar Moça de Pano"}));
  expect(JSON.parse(localStorage.getItem("paranatur-favorites-v1")!)).toContain("moca-de-pano");
  fireEvent.click(screen.getByRole("button",{name:"Ver ficha da marca"}));
  expect(screen.getByRole("region",{name:"Ficha de Moça de Pano"})).toBeInTheDocument();
  expect(screen.getByRole("button",{name:"Limpar histórico"})).toBeInTheDocument();
 });
 it("shows a helpful empty state",async()=>{
  await publicCatalog();fireEvent.change(screen.getByLabelText("Buscar marcas"),{target:{value:"zz-inexistente"}});
  expect(screen.getByText("Nenhuma loja neste filtro.")).toBeInTheDocument();
 });
});

describe("Extended catalog discovery",()=>{
 it("searches malls by city and filters by Instagram availability",async()=>{
  await publicCatalog();
  fireEvent.change(screen.getByLabelText("Buscar shopping ou cidade"),{target:{value:"brusque"}});
  expect(screen.queryByRole("button",{name:"Explorar Paraná Moda Park Maringá"})).not.toBeInTheDocument();
  expect(screen.getByRole("button",{name:"Explorar Master Shopping Brusque"})).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Instagram disponível"}));
  const expected=initialBrands.filter(b=>b.instagram).length;
  expect(screen.getByText(expected+" lojas encontradas")).toBeInTheDocument();
 });
 it("compares no more than three units and can clear the comparison",async()=>{
  await publicCatalog();
  const buttons=screen.getAllByRole("button",{name:"Comparar unidade"});
  for(let i=0;i<4;i++)fireEvent.click(buttons[i]);
  expect(screen.getByText("Compare seus fornecedores (3/3)")).toBeInTheDocument();
  expect(screen.getByText("Compare até três unidades por vez.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Limpar comparação"}));
  expect(screen.queryByText("Compare seus fornecedores (3/3)")).not.toBeInTheDocument();
 });
 it("does not expose stale seed entries when a configured service fails",async()=>{
  vi.stubEnv("VITE_SUPABASE_URL","https://mock.invalid");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","sb_publishable_mock");
  vi.stubGlobal("fetch",vi.fn(async()=>new Response("",{status:503})));
  const {Catalog}=await import("../components/catalog");render(<Catalog/>);
  expect(await screen.findByText(/A atualização online está indisponível/)).toBeInTheDocument();
  expect(screen.queryByRole("button",{name:"Explorar Paraná Moda Park Maringá"})).not.toBeInTheDocument();
 });
});