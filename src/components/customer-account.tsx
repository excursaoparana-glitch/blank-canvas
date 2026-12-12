import { useEffect,useState,type FormEvent } from "react";
import { UserRound, Mail, LockKeyhole, Eye, EyeOff, ArrowLeft, LogOut, CheckCircle2 } from "lucide-react";
import { authConfigured,authBase,authKey,authRequest,callbackUrl,parseAuthCallback,type Session } from "../lib/customer-auth";
import {smallPhoto,validPhoto} from "../lib/small-photo";
type Mode="login"|"signup"|"recover"|"reset"|"account";
export function CustomerAccount({onSessionChange}:{onSessionChange?:(session:Session|null)=>void}={}){
 const [mode,setMode]=useState<Mode>("login");
 const [session,setSession]=useState<Session|null>(null);
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [confirm,setConfirm]=useState("");
 const [visible,setVisible]=useState(false);
 const [caps,setCaps]=useState(false);
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState("");
 const [recoverySession,setRecoverySession]=useState(false);
 const [error,setError]=useState("");
 const [displayName,setDisplayName]=useState("");const [avatar,setAvatar]=useState("");
 useEffect(()=>{onSessionChange?.(mode==="account"&&!recoverySession?session:null)},[session,mode,recoverySession,onSessionChange]);
 useEffect(()=>{const metadata=session?.user?.user_metadata;setDisplayName(typeof metadata?.display_name==="string"?metadata.display_name:"");setAvatar("");if(!session?.user?.id||mode!=="account"||recoverySession)return;let active=true;fetch(authBase+"/rest/v1/customer_profiles?select=display_name,avatar&user_id=eq."+encodeURIComponent(session.user.id),{headers:{apikey:authKey,Authorization:"Bearer "+session.access_token}}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(rows=>{if(active&&Array.isArray(rows)&&rows[0]){setDisplayName(rows[0].display_name||"");setAvatar(validPhoto(rows[0].avatar)?rows[0].avatar:"")}}).catch(()=>{});return()=>{active=false}},[session,mode,recoverySession]);
 function navigate(next:Mode){setMode(next);setPassword("");setConfirm("");setError("");setNotice("");setVisible(false);setCaps(false)}
 useEffect(()=>{
  const result=parseAuthCallback(window.location.hash,window.location.search);
  if(result.kind==="none")return;
  const url=new URL(window.location.href);url.searchParams.delete("conta");url.searchParams.delete("error");url.searchParams.delete("error_code");url.searchParams.delete("error_description");url.hash="conta";window.history.replaceState(null,"",url.pathname+url.search+url.hash);document.getElementById("conta")?.scrollIntoView?.({block:"start"});
  if(result.kind==="error"){setError("Este link expirou ou não é válido. Solicite um novo e-mail.");setMode("recover");return}
  if(!authConfigured){setError("O serviço de contas ainda não está disponível.");return}
  let active=true;
  authRequest<NonNullable<Session["user"]>>("user",undefined,result.token,"GET").then(user=>{if(!active)return;setSession({access_token:result.token,user});setRecoverySession(result.kind==="recovery");setEmail(user.email||"");setMode(result.kind==="recovery"?"reset":"account");if(result.kind==="confirmed")setNotice("E-mail confirmado. Bem-vindo à Paraná Tour!")}).catch(()=>{if(active){setMode("recover");setError("Link inválido ou expirado. Solicite um novo e-mail.")}});
  return()=>{active=false}
 },[]);
 useEffect(()=>{
  if(!session?.expires_in)return;
  const timeout=setTimeout(()=>{setSession(null);setMode("login");setNotice("Sua sessão expirou. Entre novamente.")},Math.max(1,session.expires_in-5)*1000);
  return()=>clearTimeout(timeout)
 },[session]);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;setBusy(true);setError("");setNotice("");
  try{
   const address=email.trim();
   if((mode==="signup"||mode==="reset")&&(password.length<8||password!==confirm))throw Error("Use pelo menos 8 caracteres e confirme a mesma senha.");
   if(mode==="recover"){
    await authRequest("recover?redirect_to="+encodeURIComponent(callbackUrl(window.location.origin,true)),{email:address});
    setNotice("Se houver uma conta associada a este e-mail, enviaremos um link para redefinir a senha. Confira também o spam.");
   }else if(mode==="signup"){
    const data=await authRequest<Session>("signup?redirect_to="+encodeURIComponent(callbackUrl(window.location.origin)),{email:address,password,data:{display_name:displayName.trim()}});
    if(data.access_token){setSession(data);navigate("account");setNotice("Conta criada. Bem-vindo!")}
    else{navigate("login");setNotice("Confira seu e-mail para confirmar o cadastro. Depois, entre com sua senha.")}
   }else if(mode==="reset"){
    if(!session?.access_token)throw Error("Solicite um novo link de recuperação.");
    await authRequest("user",{password},session.access_token,"PUT");
    await authRequest("logout",undefined,session.access_token).catch(()=>{});
    setSession(null);setRecoverySession(false);navigate("login");setNotice("Senha alterada. Entre com sua nova senha.");
   }else{
    const data=await authRequest<Session>("token?grant_type=password",{email:address,password});
    if(!data.access_token)throw Error("Não foi possível entrar.");
    setSession(data);navigate("account");setNotice("Você entrou na sua conta.");
   }
  }catch(err){setError((err as Error).message)}finally{setBusy(false)}
 }
 async function saveProfile(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!session||busy)return;setBusy(true);setError("");setNotice("");try{const name=displayName.trim();if(name.length<2||name.length>80)throw Error("Use um nome de 2 a 80 caracteres.");if(!session.user?.id)throw Error("Entre novamente.");const response=await fetch(authBase+"/rest/v1/customer_profiles?on_conflict=user_id",{method:"POST",headers:{apikey:authKey,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates"},body:JSON.stringify({user_id:session.user.id,display_name:name,avatar})});if(!response.ok)throw Error("Não foi possível salvar o perfil.");setNotice("Perfil atualizado.")}catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 async function logout(){setBusy(true);try{if(session)await authRequest("logout",undefined,session.access_token)}catch{/* clear locally */}finally{setSession(null);setRecoverySession(false);navigate("login");setBusy(false)}}
 return <section id="conta" className="pt-wrap pt-section pa"><div className="pa-shell"><div><div className="pt-kicker"><UserRound size={17}/> ÁREA DO LOJISTA</div><h2>Seu acesso à Paraná Tour.</h2><p className="pt-lead">Crie sua conta para ter seu próprio acesso. O catálogo e as viagens continuam disponíveis para quem prefere navegar sem cadastro.</p><div className="pa-note"><LockKeyhole size={22}/><div><strong>Seu acesso é pessoal.</strong><p>As contas de clientes não têm acesso às ferramentas administrativas.</p></div></div></div><div className="pa-form">
 {!authConfigured?<><h3>Área de clientes</h3><p role="status">A autenticação está preparada, mas a conexão segura com o serviço de contas ainda precisa ser configurada.</p><a className="pt-btn pt-outline" href="#marcas">Explorar marcas sem conta</a></>:mode==="account"&&session?<><CheckCircle2 size={32}/><h3>Minha conta</h3><p>Você está conectado como {session.user?.email||email}. A sessão termina ao fechar ou recarregar a página.</p><form className="pt-form" onSubmit={saveProfile}><h3>Meu perfil</h3>{avatar&&<img src={avatar} alt="Foto do perfil" style={{width:96,height:96,borderRadius:"50%",objectFit:"cover"}}/>}<label>Nome de usuário<input required minLength={2} maxLength={80} value={displayName} onChange={e=>setDisplayName(e.target.value)}/></label><label>Foto do perfil<input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={async e=>{const file=e.target.files?.[0];if(!file)return;setBusy(true);try{setAvatar(await smallPhoto(file,192))}catch(err){setError((err as Error).message)}finally{setBusy(false)}}}/></label>{avatar&&<button type="button" className="pt-btn pt-outline" onClick={()=>setAvatar("")}>Remover foto</button>}<button className="pt-btn pt-primary" disabled={busy}>Salvar perfil</button><small>Seu perfil é pessoal; sua foto não aparece nos depoimentos automaticamente.</small></form><a className="pt-btn pt-primary" href="#marcas">Explorar marcas</a><button className="pt-btn pt-outline" onClick={()=>navigate("reset")}>Alterar senha</button><button className="pt-btn pt-outline" disabled={busy} onClick={logout}><LogOut size={18}/> Sair da conta</button></>:<form className="pt-form" onSubmit={submit}><h3>{mode==="signup"?"Crie sua conta":mode==="recover"?"Recuperar senha":mode==="reset"?"Defina sua nova senha":"Entre na sua conta"}</h3>{mode==="signup"&&<label>Nome de usuário<input maxLength={80} value={displayName} onChange={e=>setDisplayName(e.target.value)} autoComplete="name"/></label>}{mode!=="reset"&&<label><span><Mail size={16}/> E-mail</span><input name="email" type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} maxLength={254}/></label>}{mode!=="recover"&&<label><span><LockKeyhole size={16}/> {mode==="reset"?"Nova senha":"Senha"}</span><div className="pa-password"><input name="password" type={visible?"text":"password"} required minLength={mode==="login"?1:8} maxLength={128} autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} onKeyUp={e=>setCaps(e.getModifierState("CapsLock"))} onBlur={()=>setCaps(false)}/><button type="button" aria-label={visible?"Ocultar senha":"Mostrar senha"} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={19}/>:<Eye size={19}/>}</button></div>{caps&&<small role="status">Caps Lock está ativado.</small>}{(mode==="signup"||mode==="reset")&&password&&<small>{password.length>=8?"✓ Comprimento mínimo atingido.":"Use pelo menos 8 caracteres."}</small>}</label>}{(mode==="signup"||mode==="reset")&&<label>Confirme a senha<input type={visible?"text":"password"} required minLength={8} maxLength={128} autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)}/>{confirm&&<small role="status">{confirm===password?"✓ Senhas iguais.":"As senhas ainda não coincidem."}</small>}</label>}{mode==="signup"&&<small>Ao se cadastrar, seu e-mail será usado para administrar o acesso e enviar mensagens de confirmação e recuperação. <a href="#privacidade">Veja a privacidade.</a></small>}<button className="pt-btn pt-primary" disabled={busy||((mode==="signup"||mode==="reset")&&(password.length<8||password!==confirm))}>{busy?"Processando…":mode==="signup"?"Criar conta":mode==="recover"?"Enviar e-mail de recuperação":mode==="reset"?"Salvar nova senha":"Entrar"}</button>{mode==="login"?<><button type="button" className="pa-text" onClick={()=>navigate("recover")}>Esqueci minha senha</button><button type="button" className="pt-btn pt-outline" onClick={()=>navigate("signup")}>Ainda não tenho conta</button></>:<button type="button" className="pa-text" onClick={()=>{if(mode==="reset"&&recoverySession){void logout()}else if(mode==="reset"&&session)navigate("account");else navigate("login")}}><ArrowLeft size={16}/> Voltar</button>}</form>}
 {notice&&<p role="status" className="pa-success">{notice}</p>}{error&&<p role="alert" className="pa-error">{error}</p>}</div></div><style>{styles}</style></section>
}
const styles=`
.pa-shell{display:grid;grid-template-columns:1fr .9fr;gap:40px;padding:clamp(22px,5vw,55px);background:linear-gradient(130deg,#ffead8,#f3f6fa);border:1px solid #e4dbd2;border-radius:26px}.pa .pt-kicker,.pa-form label>span{display:flex;align-items:center;gap:7px}.pa-note{display:flex;gap:12px;align-items:flex-start;margin-top:26px;font-size:15px;color:#26384c}.pa-note svg{flex-shrink:0}.pa-form{padding:24px;background:#fff;border:1px solid #dde2e8;border-radius:18px;display:grid;gap:15px;align-content:start;min-width:0}.pa-form h3{margin:0 0 9px}.pa-password{position:relative}.pa-password input{padding-right:48px}.pa-password button{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;color:#26384c;padding:6px}.pa-text{display:flex;justify-content:center;align-items:center;gap:6px;color:#96340e;background:none;border:0;font-size:15px;font-weight:750;padding:8px}.pa-success,.pa-error{border-radius:10px;padding:12px;font-size:14px;font-weight:650}.pa-form .pa-success{color:#185e35;background:#ecf9ef}.pa-form .pa-error{color:#8c2626;background:#fff0ef}.pa-form small a{color:#96340e;text-decoration:underline}@media(max-width:760px){.pa-shell{grid-template-columns:1fr;gap:22px;padding:20px}.pa-form{padding:18px}}
`;
