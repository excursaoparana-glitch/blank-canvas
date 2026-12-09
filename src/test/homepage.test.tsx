import { render,screen,fireEvent,cleanup } from "@testing-library/react";
import { describe,it,expect,afterEach,vi } from "vitest";
afterEach(()=>{cleanup();localStorage.clear();window.history.replaceState(null,"","/");vi.unstubAllEnvs();vi.resetModules()});
async function setup(){
 vi.stubEnv("VITE_SUPABASE_URL","");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","");vi.stubEnv("VITE_SUPABASE_ANON_KEY","");
 const {Index}=await import("../routes/index");
 return render(<Index/>);
}
describe("Homepage integration",()=>{
 it("renders every main module and unique IDs for internal navigation",async()=>{
  const {container}=await setup();
  expect(screen.getAllByRole("heading",{level:1})).toHaveLength(1);
  const ids=Array.from(container.querySelectorAll("[id]"),e=>e.id);
  expect(new Set(ids).size).toBe(ids.length);
  for(const id of ["inicio","conteudo","assessoria","destinos","shoppings","segmentos","marcas","agenda","planejamento","ferramentas","conta","avaliacoes","privacidade","contato"])expect(ids).toContain(id);
  for(const anchor of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')){
   if(anchor.hash==="#administracao")continue;
   expect(ids).toContain(anchor.hash.slice(1));
  }
 });
 it("mobile menu opens, closes on navigation and Escape",async()=>{
  await setup();
  const menu=screen.getByRole("button",{name:"Abrir menu"});
  fireEvent.click(menu);expect(screen.getByRole("navigation",{name:"Menu móvel"})).toBeInTheDocument();
  fireEvent.keyDown(window,{key:"Escape"});expect(screen.queryByRole("navigation",{name:"Menu móvel"})).not.toBeInTheDocument();
  fireEvent.click(menu);const nav=screen.getByRole("navigation",{name:"Menu móvel"});fireEvent.click(nav.querySelector('a[href="#marcas"]')!);expect(screen.queryByRole("navigation",{name:"Menu móvel"})).not.toBeInTheDocument();
 });
 it("keeps both commercial contacts and gates administrative functions",async()=>{
  await setup();
  const links=screen.getAllByRole("link");
  expect(links.some(a=>a.getAttribute("href")?.startsWith("https://wa.me/5534984081415"))).toBe(true);
  expect(links.some(a=>a.getAttribute("href")?.startsWith("https://wa.me/5564981318553"))).toBe(true);
  expect(screen.queryByText("Painel da equipe")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("link",{name:"Área da equipe"}));
  expect(screen.getByText(/aguardando a conexão segura/)).toBeInTheDocument();
  expect(screen.queryByText("Painel da equipe")).not.toBeInTheDocument();
 });
});
