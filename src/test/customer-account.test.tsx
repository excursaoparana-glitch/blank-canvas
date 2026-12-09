import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
afterEach(()=>{cleanup();window.history.replaceState(null,"","/");vi.unstubAllEnvs();vi.unstubAllGlobals();vi.resetModules()});
async function setup(){
 vi.stubEnv("VITE_SUPABASE_URL","https://mock.invalid");vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY","sb_publishable_mock");
 const fetcher=vi.fn(async (input:RequestInfo|URL,options?:RequestInit)=>{
  const url=String(input);let data:unknown={};
  if(url.includes("token?grant_type=password"))data={access_token:"test-token",user:{id:"customer",email:"lojista@example.invalid"}};
  if(url.endsWith("/user")&&options?.method==="GET")data={id:"customer",email:"lojista@example.invalid"};
  return new Response(JSON.stringify(data),{status:200});
 });
 vi.stubGlobal("fetch",fetcher);return fetcher;
}
describe("Customer account with simulated Auth API",()=>{
 it("calls the recovery endpoint without leaking the existence of an account",async()=>{
  const fetcher=await setup();const {CustomerAccount}=await import("../components/customer-account");render(<CustomerAccount/>);
  fireEvent.click(screen.getByRole("button",{name:"Esqueci minha senha"}));
  fireEvent.change(screen.getByLabelText("E-mail"),{target:{value:"lojista@example.invalid"}});
  fireEvent.click(screen.getByRole("button",{name:"Enviar e-mail de recuperação"}));
  expect(await screen.findByText(/Se houver uma conta associada/)).toBeInTheDocument();
  expect(String(fetcher.mock.calls[0][0])).toContain("/auth/v1/recover?redirect_to=");
  expect(JSON.parse(String(fetcher.mock.calls[0][1]?.body))).toEqual({email:"lojista@example.invalid"});
 });
 it("registers a new account and asks for email confirmation",async()=>{
  const fetcher=await setup();const {CustomerAccount}=await import("../components/customer-account");render(<CustomerAccount/>);
  fireEvent.click(screen.getByRole("button",{name:"Ainda não tenho conta"}));
  fireEvent.change(screen.getByLabelText("E-mail"),{target:{value:"lojista@example.invalid"}});
  fireEvent.change(screen.getByLabelText("Senha",{exact:true}),{target:{value:"examplePass123"}});
  fireEvent.change(screen.getByLabelText("Confirme a senha"),{target:{value:"examplePass123"}});
  fireEvent.click(screen.getByRole("button",{name:"Criar conta"}));
  expect(await screen.findByText(/Confira seu e-mail para confirmar/)).toBeInTheDocument();
  expect(String(fetcher.mock.calls[0][0])).toContain("/auth/v1/signup?redirect_to=");
 });
 it("logs in and logs out without granting admin functions",async()=>{
  await setup();const {CustomerAccount}=await import("../components/customer-account");render(<CustomerAccount/>);
  fireEvent.change(screen.getByLabelText("E-mail"),{target:{value:"lojista@example.invalid"}});
  fireEvent.change(screen.getByLabelText("Senha",{exact:true}),{target:{value:"examplePass123"}});
  fireEvent.click(screen.getByRole("button",{name:"Entrar"}));
  expect(await screen.findByText("Minha conta")).toBeInTheDocument();
  expect(screen.queryByText("Painel da equipe")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Sair da conta"}));
  expect(await screen.findByText("Entre na sua conta")).toBeInTheDocument();
 });
 it("handles a password recovery callback and clears the token from the browser URL",async()=>{
  const fetcher=await setup();window.history.replaceState(null,"","/?conta=recuperar#access_token=mock-recovery-token&type=recovery");
  const {CustomerAccount}=await import("../components/customer-account");render(<CustomerAccount/>);
  expect(await screen.findByText("Defina sua nova senha")).toBeInTheDocument();
  expect(window.location.hash).toBe("#conta");
  fireEvent.change(screen.getByLabelText("Nova senha",{exact:true}),{target:{value:"anotherPass123"}});
  fireEvent.change(screen.getByLabelText("Confirme a senha"),{target:{value:"anotherPass123"}});
  fireEvent.click(screen.getByRole("button",{name:"Salvar nova senha"}));
  expect(await screen.findByText(/Senha alterada/)).toBeInTheDocument();
  expect(fetcher.mock.calls.some(([url,o])=>String(url).endsWith("/auth/v1/user")&&o?.method==="PUT")).toBe(true);
 });
});
