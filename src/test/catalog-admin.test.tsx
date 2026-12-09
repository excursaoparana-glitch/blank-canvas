import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
afterEach(()=>{cleanup();vi.unstubAllEnvs();vi.unstubAllGlobals();vi.resetModules()});
async function setup(){
 vi.stubEnv("VITE_SUPABASE_URL","https://mock.invalid");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","sb_publishable_mock");
 const mall={id:"pmp",name:"Paraná Moda Park",city:"Maringá",uf:"PR",description:"Atacado",address:"PR-317",published:true};
 const brands=[{id:"brand-test",name:"Marca Teste",mall_id:"pmp",segments:["Feminina"],unit:"10",whatsapp:"5544999991111",instagram:"",website:"",published:true}];
 const fetcher=vi.fn(async (input:RequestInfo|URL,options?:RequestInit)=>{
  const url=String(input);let data:unknown=[];
  if(options?.method==="POST"||options?.method==="PATCH")return new Response(null,{status:204});
  if(url.includes("catalog_malls"))data=[mall];
  if(url.includes("catalog_brands"))data=brands;
  return new Response(JSON.stringify(data),{status:200});
 });
 vi.stubGlobal("fetch",fetcher);
 const {CatalogAdmin}=await import("../components/catalog-admin");render(<CatalogAdmin token="admin-test-token"/>);
 return fetcher;
}
describe("Protected catalog admin with simulated API",()=>{
 it("loads directory and submits a new store with normalized phone number",async()=>{
  const fetcher=await setup();
  await screen.findByText("Marca Teste");
  fireEvent.change(screen.getByLabelText("Nome da marca"),{target:{value:"Nova marca"}});
  fireEvent.change(screen.getByLabelText("Shopping"),{target:{value:"pmp"}});
  fireEvent.click(screen.getByRole("button",{name:"Fitness"}));
  fireEvent.change(screen.getByLabelText("WhatsApp com DDD"),{target:{value:"(44) 99999-2222"}});
  fireEvent.click(screen.getByRole("checkbox",{name:"Mostrar no site"}));
  fireEvent.click(screen.getByRole("button",{name:"Salvar marca"}));
  expect(await screen.findByText("Marca salva.")).toBeInTheDocument();
  const call=fetcher.mock.calls.find(([u,o])=>String(u).endsWith("/rest/v1/catalog_brands")&&o?.method==="POST");
  expect(call).toBeDefined();
  expect(JSON.parse(String(call![1]?.body))).toMatchObject({name:"Nova marca",mall_id:"pmp",segments:["Fitness"],whatsapp:"5544999992222",published:true});
  expect(new Headers(call![1]?.headers).get("Authorization")).toBe("Bearer admin-test-token");
 });
 it("supports editing and hiding a mall",async()=>{
  const fetcher=await setup();await screen.findByText("Marca Teste");
  fireEvent.click(screen.getByRole("button",{name:"Shoppings"}));
  fireEvent.click(screen.getByRole("button",{name:"Editar"}));
  expect(screen.getByLabelText("Nome")).toHaveValue("Paraná Moda Park");
  fireEvent.click(screen.getByRole("checkbox",{name:"Mostrar no site"}));
  fireEvent.click(screen.getByRole("button",{name:"Salvar shopping"}));
  expect(await screen.findByText("Shopping salvo.")).toBeInTheDocument();
  const call=fetcher.mock.calls.find(([u,o])=>String(u).includes("/catalog_malls?id=eq.pmp")&&o?.method==="PATCH");
  expect(JSON.parse(String(call?.[1]?.body))).toMatchObject({published:false});
 });
 it("shows the actual gallery upload controls",async()=>{
  await setup();await screen.findByText("Marca Teste");
  fireEvent.click(screen.getByRole("button",{name:"Galerias"}));
  expect(screen.getByLabelText("Fotos (até 12)")).toHaveAttribute("multiple");
  expect(screen.getByText(/somente fotos com autorização/)).toBeInTheDocument();
 });
});

describe("Catalog completeness",()=>{
 it("shows metrics, filters incomplete contacts and hides matching records when filters change",async()=>{
  await setup();await screen.findByText("Marca Teste");
  expect(screen.getByText("Shoppings sem fotos")).toBeInTheDocument();
  expect(screen.getByText("Cadastro incompleto")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Qualidade do cadastro"),{target:{value:"phone"}});
  expect(screen.queryByText("Marca Teste")).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Qualidade do cadastro"),{target:{value:"instagram"}});
  expect(screen.getByText("Marca Teste")).toBeInTheDocument();
  expect(screen.getByRole("button",{name:"Exportar catálogo CSV"})).toBeEnabled();
 });
});