import { render,screen,fireEvent,cleanup } from "@testing-library/react";
import { describe,it,expect,afterEach,vi } from "vitest";
afterEach(()=>{cleanup();localStorage.clear();vi.unstubAllGlobals();vi.unstubAllEnvs();vi.restoreAllMocks();vi.resetModules()});
describe("Testemunhos da empresa",()=>{
 it("envia avaliação pública identificada de zero estrelas, sem publicar imediatamente",async()=>{
  vi.stubEnv("VITE_SUPABASE_URL","https://mock.invalid");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","sb_publishable_mock");
  const fetcher=vi.fn(async (_input:RequestInfo|URL,opts?:RequestInit)=>opts?.method==="POST"?new Response(null,{status:204}):new Response("[]",{status:200}));
  vi.stubGlobal("fetch",fetcher);const {Testimonials}=await import("../components/testimonials");render(<Testimonials session={{access_token:"mock-token",user:{id:"u"}}}/>);
  fireEvent.change(screen.getByLabelText("Nome público"),{target:{value:"Cliente Teste"}});
  fireEvent.click(screen.getByRole("button",{name:"0 estrelas"}));fireEvent.change(screen.getByLabelText("Seu depoimento"),{target:{value:"Uma experiência de compras para avaliar."}});fireEvent.click(screen.getByRole("checkbox"));fireEvent.click(screen.getByRole("button",{name:"Enviar depoimento"}));
  expect(await screen.findByText(/aparecerá após a moderação/)).toBeInTheDocument();
  const post=fetcher.mock.calls.find(([,o])=>o?.method==="POST");expect(JSON.parse(String(post?.[1]?.body))).toMatchObject({name:"Cliente Teste",rating:0,photo:""});expect(JSON.parse(String(post?.[1]?.body))).not.toHaveProperty("approved");
 });
 it("guests cannot submit testimonials",async()=>{
  vi.stubEnv("VITE_SUPABASE_URL","https://mock.invalid");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","sb_publishable_mock");vi.stubGlobal("fetch",vi.fn(async()=>new Response("[]",{status:200})));
  const {Testimonials}=await import("../components/testimonials");render(<Testimonials session={null}/>);
  expect(screen.getByRole("link",{name:"Entrar ou cadastrar"})).toHaveAttribute("href","#conta");expect(screen.queryByRole("button",{name:"Enviar depoimento"})).not.toBeInTheDocument();
 });
});
describe("Ferramentas de histórico e aplicativo",()=>{
 it("saves and restores an earlier calculation",async()=>{
  const {PurchaseToolkit}=await import("../components/purchase-toolkit");render(<PurchaseToolkit/>);
  fireEvent.change(screen.getByLabelText("Orçamento (R$)"),{target:{value:"1000"}});fireEvent.change(screen.getByLabelText("Nome da simulação"),{target:{value:"Verão"}});
  fireEvent.click(screen.getByRole("button",{name:"Salvar cálculo no histórico"}));expect(screen.getByText("Verão",{exact:true})).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("paranatur-purchase-plan-v1-history")!)[0].plan.budget).toBe(1000);
  fireEvent.change(screen.getByLabelText("Orçamento (R$)"),{target:{value:"2000"}});vi.spyOn(window,"confirm").mockReturnValue(true);fireEvent.click(screen.getByRole("button",{name:"Restaurar"}));
  expect(screen.getByLabelText("Orçamento (R$)")).toHaveValue(1000);
 });
 it("remembers cookie preference and lets users reopen it",async()=>{
  const {SiteUtilities}=await import("../components/site-utilities");render(<SiteUtilities/>);
  fireEvent.click(screen.getByRole("button",{name:"Somente necessários"}));expect(localStorage.getItem("paranatour-cookie-preference-v1")).toBe("essential");
  expect(screen.queryByRole("region",{name:"Preferências de cookies"})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Preferências de cookies"}));expect(screen.getByRole("region",{name:"Preferências de cookies"})).toBeInTheDocument();
 });
});