// Supabase Auth REST client. No privileged key or password is stored.
export const authBase=String(import.meta.env.VITE_SUPABASE_URL||"").replace(/\/$/,"");
export const authKey=String(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY||import.meta.env.VITE_SUPABASE_ANON_KEY||"");
export const authConfigured=Boolean(authBase&&authKey);
export type Session={access_token:string;expires_in?:number;user?:{id:string;email?:string;user_metadata?:Record<string,unknown>}};
export async function authRequest<T>(path:string,body?:unknown,token?:string,method="POST"):Promise<T>{
 if(!authConfigured)throw new Error("A conexão da conta ainda não foi configurada.");
 const headers:Record<string,string>={apikey:authKey,"Content-Type":"application/json"};
 if(token)headers.Authorization="Bearer "+token;else if(authKey.startsWith("ey"))headers.Authorization="Bearer "+authKey;
 const res=await fetch(authBase+"/auth/v1/"+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!res.ok){
  if(res.status===429)throw new Error("Muitas tentativas. Aguarde alguns minutos e tente novamente.");
  throw new Error("Não foi possível concluir. Confira os dados ou tente novamente mais tarde.");
 }
 const raw=await res.text();return (raw?JSON.parse(raw):undefined) as T;
}
export function callbackUrl(origin:string,recovery=false){return origin+"/?conta="+(recovery?"recuperar":"confirmar")}
export function parseAuthCallback(hash:string,search:string){
 const h=new URLSearchParams(hash.replace(/^#/,""));const q=new URLSearchParams(search);
 const token=h.get("access_token");const type=h.get("type");const intent=q.get("conta");
 if(h.get("error")||q.get("error"))return {kind:"error" as const,token:""};
 if(token&&(type==="recovery"||intent==="recuperar"))return {kind:"recovery" as const,token};
 if(token&&(type==="signup"||type==="email"||intent==="confirmar"))return {kind:"confirmed" as const,token};
 return {kind:"none" as const,token:""};
}
