import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
afterEach(()=>{cleanup();vi.unstubAllGlobals();vi.unstubAllEnvs();vi.resetModules()});
const trip={id:"00000000-0000-4000-8000-000000000991",title:"Viagem de teste",destination:"Maringá",start_date:"2026-12-13",end_date:"2026-12-14",description:"Teste",published:true};
function fakeBackend(allowed:boolean){
  vi.stubEnv("VITE_SUPABASE_URL","https://mock.invalid");
  vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","sb_publishable_mock");
  const fn=vi.fn(async (input:RequestInfo|URL,options?:RequestInit)=>{
    const url=String(input);
    let data:unknown=[];
    if(url.includes("/auth/v1/token"))data={access_token:"test-token",user:{id:"admin-test"}};
    else if(url.includes("/rest/v1/trip_admins"))data=allowed?[{user_id:"admin-test"}]:[];
    else if(url.includes("/rest/v1/trips")&&options?.method!=="POST")data=[trip];
    if(options?.method==="POST"&&!url.includes("/auth/v1/token"))return new Response(null,{status:204});
    return new Response(JSON.stringify(data),{status:200,headers:{"Content-Type":"application/json"}});
  });
  vi.stubGlobal("fetch",fn);
  return fn;
}
function login(){
  fireEvent.change(screen.getByLabelText("E-mail"),{target:{value:"teste@example.invalid"}});
  fireEvent.change(screen.getByLabelText("Senha"),{target:{value:"test-password"}});
  fireEvent.click(screen.getByRole("button",{name:"Entrar"}));
}
describe("Painel administrativo — contrato simulado com API",()=>{
 it("rejeita usuário autenticado sem autorização de administrador",async()=>{
   fakeBackend(false);
   const {AdminPanel}=await import("../components/trips-hub");
   render(<AdminPanel/>);login();
   expect(await screen.findByText("Esta conta não tem acesso à administração.")).toBeInTheDocument();
   expect(screen.queryByText("Painel da equipe")).not.toBeInTheDocument();
 });
 it("permite ao administrador abrir QR individual e encerrar sessão",async()=>{
   fakeBackend(true);
   const {AdminPanel}=await import("../components/trips-hub");
   render(<AdminPanel/>);login();
   expect(await screen.findByText("Painel da equipe")).toBeInTheDocument();
   fireEvent.click(screen.getByRole("button",{name:"QR Code da viagem"}));
   expect(screen.getByRole("img",{name:"QR Code para Viagem de teste"})).toBeInTheDocument();
   expect(screen.getByLabelText("Link permanente da viagem")).toHaveValue("https://paranatour.com.br/?viagem="+trip.id+"#agenda");
   fireEvent.click(screen.getByRole("button",{name:"Sair"}));
   await waitFor(()=>expect(screen.getByLabelText("Senha")).toBeInTheDocument());
   expect(screen.queryByText("Painel da equipe")).not.toBeInTheDocument();
 });
});
