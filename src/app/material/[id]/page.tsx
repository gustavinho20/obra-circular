"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Material = {
 id: string; usuario_id: string; titulo: string; descricao: string; categoria: string;
 condicao: string; quantidade: number; unidade: string;
 modalidade: "venda" | "troca" | "doacao"; preco: number | null;
 cidade: string; bairro: string; fotos: string[]; criado_em: string;
};
const campos = "id,usuario_id,titulo,descricao,categoria,condicao,quantidade,unidade,modalidade,preco,cidade,bairro,fotos,criado_em";
const moeda = (n: number) => Number(n).toLocaleString("pt-BR", {style:"currency",currency:"BRL"});
const rotulos = {venda:"Venda",troca:"Troca / Permuta",doacao:"Doação"};
const preco = (m: Material) => m.modalidade === "doacao" ? "Gratuito" : m.modalidade === "troca" ? "A combinar" : m.preco === null ? "Não informado" : moeda(m.preco);
const motivos = [
 ["informacao_falsa", "Informação falsa"],
 ["material_perigoso", "Material perigoso"],
 ["anuncio_inadequado", "Anúncio inadequado"],
 ["fraude", "Suspeita de fraude"],
 ["outro", "Outros motivos"],
] as const;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function Icon({nome}:{nome:string}) {return <span aria-hidden="true" className="material-symbols-outlined">{nome}</span>}
function Foto({src,alt}:{src?:string;alt:string}) {
 const [falhou,setFalhou]=useState(false);
 return src && !falhou ? <img src={src} alt={alt} onError={()=>setFalhou(true)} className="w-full h-full object-cover"/> : <div className="w-full h-full flex flex-col items-center justify-center text-on-surface-variant gap-2"><Icon nome="image"/><span className="text-sm">Foto indisponível</span></div>;
}
export default function MaterialPage(){
 const params=useParams<{id:string}>();
 const id=params.id;
 return <Detalhes key={id} id={id}/>;
}
function Detalhes({id}:{id:string}){
 const router=useRouter();
 const [material,setMaterial]=useState<Material|null>(null);
 const [relacionados,setRelacionados]=useState<Material[]>([]);
 const [carregando,setCarregando]=useState(true);
 const [erro,setErro]=useState("");
 const [tentativa,setTentativa]=useState(0);
 const [foto,setFoto]=useState(0);
 const [mensagem,setMensagem]=useState("");
 const [contatando,setContatando]=useState(false);
 const [erroContato,setErroContato]=useState("");
 const [linkContato,setLinkContato]=useState("");
 const [favorito,setFavorito]=useState(false);
 const [favoritoPronto,setFavoritoPronto]=useState(false);
 const [salvandoFavorito,setSalvandoFavorito]=useState(false);
 const [erroFavorito,setErroFavorito]=useState("");
 const [abrirDenuncia,setAbrirDenuncia]=useState(false);
 const [motivoDenuncia,setMotivoDenuncia]=useState("");
 const [descricaoDenuncia,setDescricaoDenuncia]=useState("");
 const [enviandoDenuncia,setEnviandoDenuncia]=useState(false);
 const [erroDenuncia,setErroDenuncia]=useState("");
 const [denunciado,setDenunciado]=useState(false);
 const [usuarioAtual,setUsuarioAtual]=useState<string|null>(null);
 const travaDenuncia=useRef(false);
 useEffect(()=>{
  let ativo=true;
  async function consultarDenuncia(){
   try {
    if(!uuid.test(id))return;
    const {data:{user}}=await supabase.auth.getUser();
    if(!ativo)return;
    setUsuarioAtual(user?.id??null);
    if(!user)return;
    const {data,error}=await supabase.from("denuncias").select("id").eq("usuario_id",user.id).eq("material_id",id).maybeSingle();
    if(!error&&ativo)setDenunciado(Boolean(data));
   }catch{/* A inserção continua protegida pelo banco. */}
  }
  void consultarDenuncia();
  return ()=>{ativo=false;};
 },[id]);
 async function denunciar(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(!material||travaDenuncia.current||denunciado)return;
  if(!motivos.some(([valor])=>valor===motivoDenuncia)||descricaoDenuncia.trim().length>500){
   setErroDenuncia("Selecione um motivo válido e use até 500 caracteres.");return;
  }
  travaDenuncia.current=true;setEnviandoDenuncia(true);setErroDenuncia("");
  try{
   const {data:{user},error:authError}=await supabase.auth.getUser();
   if(!user){router.push("/login");return;}
   if(authError)throw authError;
   if(user.id===material.usuario_id){setErroDenuncia("Você não pode denunciar seu próprio anúncio.");return;}
   const {error}=await supabase.from("denuncias").insert({usuario_id:user.id,material_id:material.id,motivo:motivoDenuncia,descricao:descricaoDenuncia.trim()||null});
   if(error&&error.code!=="23505")throw error;
   setDenunciado(true);setAbrirDenuncia(false);setMotivoDenuncia("");setDescricaoDenuncia("");
  }catch{setErroDenuncia("Não foi possível registrar a denúncia. O anúncio pode estar indisponível. Tente novamente.");}
  finally{travaDenuncia.current=false;setEnviandoDenuncia(false);}
 }

 useEffect(()=>{
  let ativo=true;
  async function consultar(){
   try{
    if(!uuid.test(id))return;
    const {data:{user}}=await supabase.auth.getUser();
    if(!ativo)return;
    if(!user){setFavorito(false);return;}
    const {data,error}=await supabase.from("favoritos").select("id").eq("usuario_id",user.id).eq("material_id",id).maybeSingle();
    if(error)throw error;
    if(ativo)setFavorito(Boolean(data));
   }catch{if(ativo)setErroFavorito("Não foi possível consultar o favorito.");}
   finally{if(ativo)setFavoritoPronto(true);}
  }
  void consultar();
  return ()=>{ativo=false;};
 },[id]);
 async function alternarFavorito(){
  if(!material||salvandoFavorito||!favoritoPronto)return;
  setSalvandoFavorito(true);setErroFavorito("");
  try{
   const {data:{user}}=await supabase.auth.getUser();
   if(!user){router.push("/login");return;}
   // Consulta o estado atual antes de modificar, inclusive após falha de leitura.
   const {data:existente,error:consultaErro}=await supabase.from("favoritos").select("id").eq("usuario_id",user.id).eq("material_id",material.id).maybeSingle();
   if(consultaErro)throw consultaErro;
   if(existente){
    const {error}=await supabase.from("favoritos").delete().eq("usuario_id",user.id).eq("material_id",material.id);
    if(error)throw error;
    setFavorito(false);
   }else{
    const {error}=await supabase.from("favoritos").insert({usuario_id:user.id,material_id:material.id});
    if(error&&error.code!=="23505")throw error;
    setFavorito(true);
   }
  }catch{setErroFavorito("Não foi possível atualizar os favoritos. Tente novamente.");}
  finally{setSalvandoFavorito(false);}
 }

 async function contactar(){
  if(!material||contatando)return;
  setContatando(true);setErroContato("");setLinkContato("");
  try {
   const {data:{user},error:authError}=await supabase.auth.getUser();
   if(!user){router.push("/login");return;}
   if(authError)throw authError;
   const {data,error}=await supabase.rpc("obter_contato_anunciante",{p_material_id:material.id});
   if(error)throw error;
   if(typeof data!=="string"||!data.trim()){
    setErroContato("Contato indisponível. Você pode estar visualizando seu próprio anúncio, ou o material não está mais disponível.");return;
   }
   const digitos=data.replace(/\D/g,"");
   const numero=/^\d{10,11}$/.test(digitos)?"55"+digitos:digitos;
   if(!/^55[1-9]\d[2-9]\d{7,8}$/.test(numero)){
    setErroContato("O WhatsApp do anunciante não está válido.");return;
   }
   const texto=`Olá! Encontrei seu anúncio de ${material.titulo} na Obra Circular. Tenho interesse no material. Ainda está disponível?\n\n♻️ Obra Circular — Do desperdício à oportunidade.`;
   const url=`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
   setLinkContato(url);
   window.location.assign(url);
  }catch{setErroContato("Não foi possível consultar o contato. Tente novamente.");}
  finally{setContatando(false);}
 }

 useEffect(()=>{
  let ativo=true;
  async function carregar(){
   try{
    if(!uuid.test(id))return;
    const {data,error}=await supabase.from("materiais").select(campos).eq("id",id).eq("status","disponivel").eq("moderacao","visivel").maybeSingle();
    if(!ativo)return;
    if(error)throw error;
    if(!data)return;
    const m=data as Material;
    setMaterial(m);
    const {data:outros,error:erroOutros}=await supabase.from("materiais").select(campos).eq("status","disponivel").eq("moderacao","visivel").eq("categoria",m.categoria).neq("id",id).order("criado_em",{ascending:false}).limit(3);
    if(ativo&&!erroOutros)setRelacionados((outros??[]) as Material[]);
   }catch{if(ativo)setErro("Não foi possível carregar o anúncio. Tente novamente.");}
   finally{if(ativo)setCarregando(false);}
  }
  void carregar();return ()=>{ativo=false;};
 },[id,tentativa]);
 async function compartilhar(){
  try{await navigator.clipboard.writeText(window.location.href);setMensagem("Link copiado!");}
  catch{setMensagem("Não foi possível copiar. Copie o endereço na barra do navegador.");}
 }
 const fotos=material?.fotos??[];
 return <div className="min-h-screen bg-surface font-body-md text-on-surface antialiased">
<header className={"fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(21,128,61,0.06)]"}><div className={"h-20 max-w-[1280px] mx-auto px-gutter flex items-center justify-between gap-space-md"}><div className={"flex items-center gap-space-md shrink-0"}><div className={"flex items-center gap-space-sm"}><div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white"}><span className={"material-symbols-outlined text-[28px]"}>{"recycling"}</span>
</div>
<div className={"flex flex-col"}><span className={"font-title-md text-title-md text-primary tracking-tight"}>{"Obra Circular"}</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Do desperdício à oportunidade"}</span>
</div>
</div>
<div className={"hidden xl:flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"}><span className={"material-symbols-outlined text-[16px] text-primary"}>{"location_on"}</span>
<span className={"font-label-md text-label-md text-on-surface font-semibold"}>{"Coxim, MS"}</span>
<span className={"material-symbols-outlined text-[14px] text-outline"}>{"keyboard_arrow_down"}</span>
</div>
</div>
<nav className={"hidden md:flex items-center gap-space-xs"} data-active-classes={"bg-primary-container text-on-primary font-semibold rounded-lg"}><Link className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"inicio"} href={"/"}>{"Início"}</Link>
<Link className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"catalogo-de-materiais"} href={"/catalogo"}>{"Catálogo de Materiais"}</Link>
<Link className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"painel-de-impacto"} href={"/impacto"}>{"Painel de Impacto"}</Link>
<Link className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"meus-anuncios"} href={"/painel"}>{"Meus Anúncios"}</Link>
</nav>
<div className={"flex items-center gap-space-sm shrink-0"}><Link className={"hidden sm:flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-2 rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.2)]"} data-path={"novo-anuncio"} href={"/anunciar"}><span className={"material-symbols-outlined text-[18px]"}>{"add_circle"}</span>
<span>{"Anunciar Materiais"}</span>
</Link>
<Link href="/painel" className="flex items-center gap-1 text-primary font-semibold"><span className="material-symbols-outlined">account_circle</span>Minha conta</Link></div></div></header>
 <main className="pt-24 pb-space-xl max-w-[1280px] mx-auto px-gutter w-full min-h-[70vh]">
 <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-2 text-sm mb-space-md text-on-surface-variant"><Link href="/">Início</Link><Icon nome="chevron_right"/><Link href="/catalogo" className="text-primary">Catálogo</Link>{material&&<><Icon nome="chevron_right"/><span>{material.categoria}</span></>}</nav>
 {carregando?<p role="status" className="p-10 text-center">Carregando material...</p>:erro?<div role="alert" className="p-10 bg-surface-container-lowest rounded-xl text-center"><p>{erro}</p><button className="text-primary underline mt-3" onClick={()=>{setErro("");setMaterial(null);setRelacionados([]);setCarregando(true);setTentativa(t=>t+1);}}>Tentar novamente</button></div>:!material?<section className="p-10 bg-surface-container-lowest rounded-xl text-center"><Icon nome="inventory_2"/><h1 className="font-headline-md text-headline-md mt-3">Material não encontrado ou indisponível</h1><p className="mt-2">O anúncio pode ter sido removido, ocultado, reservado ou concluído.</p><Link href="/catalogo" className="inline-block mt-4 bg-primary text-on-primary px-5 py-3 rounded-lg">Voltar ao catálogo</Link></section>:<>
 <div className="flex flex-wrap justify-between items-center gap-3 mb-space-md"><span className="bg-primary-fixed text-on-primary-fixed rounded-full px-3 py-1 text-sm">Disponível para negociação</span><div className="flex items-center gap-2"><button type="button" onClick={compartilhar} className="flex items-center gap-1 p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm"><Icon nome="share"/>Compartilhar</button><button type="button" onClick={alternarFavorito} disabled={!favoritoPronto||salvandoFavorito} aria-pressed={favorito} aria-label={favorito?"Remover dos favoritos":"Adicionar aos favoritos"} className={`flex items-center gap-1 p-2 rounded-lg shadow-sm disabled:opacity-50 ${favorito?"bg-primary-fixed text-primary":"bg-surface-container-lowest text-primary"}`}><span aria-hidden="true" className="material-symbols-outlined" style={{fontVariationSettings: favorito?"'FILL' 1":"'FILL' 0"}}>favorite</span>{salvandoFavorito?"Salvando...":favorito?"Favoritado":"Favoritar"}</button></div></div>
 {erroFavorito&&<p role="alert" className="text-error mb-3">{erroFavorito}</p>}
 {mensagem&&<p role="status" className="text-primary mb-3">{mensagem}</p>}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
 <section className="lg:col-span-7 flex flex-col gap-space-md">
 <div className="bg-surface-container-lowest rounded-xl p-space-sm shadow-sm flex flex-col gap-space-sm">
 <div className="relative w-full h-[300px] sm:h-[440px] rounded-lg overflow-hidden bg-surface-container"><Foto key={fotos[foto]} src={fotos[foto]} alt={material.titulo}/>{fotos.length>0&&<span className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1 rounded-lg text-sm">Foto {foto+1} de {fotos.length}</span>}</div>
 {fotos.length>1&&<div className="grid grid-cols-3 sm:grid-cols-6 gap-space-xs">{fotos.map((url,i)=><button key={i} type="button" aria-label={`Exibir foto ${i+1}`} aria-pressed={foto===i} onClick={()=>setFoto(i)} className={`aspect-[4/3] rounded-md overflow-hidden bg-surface-container ${foto===i?"ring-2 ring-primary":"opacity-75 hover:opacity-100"}`}><Foto src={url} alt={`Foto ${i+1} do material`}/></button>)}</div>}
 </div>
 <div className="bg-surface-container-low rounded-xl p-space-md flex items-start gap-3"><span className="text-primary"><Icon nome="health_and_safety"/></span><div><h2 className="font-bold text-primary">Informações declaradas pelo anunciante</h2><p>Confira pessoalmente a qualidade, a quantidade e as condições de uso. A plataforma não certifica a segurança dos materiais.</p></div></div>
 <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md"><h2 className="font-headline-sm text-headline-sm font-bold flex items-center gap-2"><Icon nome="tune"/>Ficha técnica e quantitativos</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">{[["Quantidade",`${Number(material.quantidade).toLocaleString("pt-BR")} ${material.unidade}`],["Categoria",material.categoria],["Condição",material.condicao],["Modalidade",rotulos[material.modalidade]]].map(([label,valor])=><div key={label} className="bg-surface-container-low rounded-lg p-space-sm"><p className="text-sm text-on-surface-variant">{label}</p><p className="font-bold break-words">{valor}</p></div>)}</div><div className="bg-surface-container rounded-lg p-space-md"><h3 className="font-bold mb-2">Descrição detalhada</h3><p className="whitespace-pre-wrap break-words leading-relaxed">{material.descricao}</p></div></div>
 <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm"><h2 className="font-headline-sm text-headline-sm font-bold flex gap-2 items-center"><Icon nome="local_shipping"/>Ponto de retirada</h2><p className="flex items-center gap-2 mt-3 text-primary"><Icon nome="location_on"/>{material.bairro} · {material.cidade}</p><p className="mt-2 text-on-surface-variant">Combine o endereço exato, o transporte e o horário diretamente com o anunciante pelo WhatsApp.</p></div>
 </section>
 <aside className="lg:col-span-5 flex flex-col gap-space-md lg:sticky lg:top-24">
 <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md flex flex-col gap-space-md"><div className="flex flex-wrap justify-between gap-2 items-center"><span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-sm font-bold">{rotulos[material.modalidade]}</span><span className="text-sm text-outline">Publicado em {new Date(material.criado_em).toLocaleDateString("pt-BR",{timeZone:"America/Campo_Grande"})}</span></div><h1 className="font-headline-lg text-headline-lg font-bold break-words">{material.titulo}</h1><p className="text-on-surface-variant">{material.categoria}</p><div><p className="text-sm text-outline">{material.modalidade==="venda"?"Preço total do lote":"Modalidade de negociação"}</p><p className="font-headline-lg text-headline-lg text-primary font-bold">{preco(material)}</p></div><button type="button" onClick={contactar} disabled={contatando} className="w-full flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary p-3.5 rounded-lg font-bold disabled:opacity-60 disabled:cursor-not-allowed"><Icon nome="chat"/>{contatando?"Consultando contato...":"Conversar via WhatsApp"}</button>{erroContato&&<p role="alert" className="text-sm text-error">{erroContato}</p>}{linkContato&&<a href={linkContato} rel="noopener noreferrer" target="_blank" className="text-primary underline text-sm">Abrir WhatsApp novamente</a>}<p className="text-sm text-on-surface-variant">A negociação é feita diretamente com o anunciante. É necessário entrar na sua conta.</p></div>
 <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm"><h2 className="font-title-md text-title-md font-bold">Responsável pelo material</h2><div className="flex gap-3 items-center mt-3"><div className="bg-primary-fixed text-on-primary-fixed rounded-full p-3"><Icon nome="person"/></div><div><p className="font-semibold">Anunciante da Obra Circular</p><p className="text-sm">{material.cidade}</p></div></div><p className="text-sm mt-3 text-on-surface-variant">O contato é consultado apenas ao solicitar uma conversa.</p></div>
 <div className="bg-primary-fixed/30 rounded-xl p-space-md"><h2 className="font-bold text-primary flex items-center gap-2"><Icon nome="eco"/>Impacto ambiental</h2><p className="mt-2">Reaproveitar materiais ajuda a reduzir desperdícios. O impacto será contabilizado após a confirmação da reutilização.</p></div>
 <div className="bg-surface-container-low rounded-lg p-space-sm text-sm flex items-start gap-2"><Icon nome="info"/><p>Confira o material antes de pagar. Evite pagamentos antecipados a desconhecidos.</p></div>
 <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-3">
 <h2 className="font-title-md text-title-md font-bold flex items-center gap-2"><Icon nome="flag"/>Denunciar anúncio</h2>
 {usuarioAtual===material.usuario_id?<p className="text-sm text-on-surface-variant">Você não pode denunciar seu próprio anúncio.</p>:denunciado?<p role="status" className="text-primary font-semibold">Sua denúncia já está registrada. A administração poderá avaliá-la.</p>:<>
 <p className="text-sm text-on-surface-variant">Encontrou informações falsas, materiais perigosos ou uma possível fraude? Informe à administração.</p>
 {!abrirDenuncia?<button type="button" onClick={()=>{setAbrirDenuncia(true);setErroDenuncia("");}} className="w-full rounded-lg border border-outline px-4 py-2 text-error font-semibold flex items-center justify-center gap-2"><Icon nome="flag"/>Denunciar anúncio</button>:<form onSubmit={denunciar} className="flex flex-col gap-3">
 <label className="flex flex-col gap-1">Motivo *<select required disabled={enviandoDenuncia} value={motivoDenuncia} onChange={e=>setMotivoDenuncia(e.target.value)} className="bg-surface-container-low rounded-lg p-3"><option value="">Selecione um motivo</option>{motivos.map(([valor,rotulo])=><option key={valor} value={valor}>{rotulo}</option>)}</select></label>
 <label className="flex flex-col gap-1">Descrição (opcional)<textarea rows={4} maxLength={500} disabled={enviandoDenuncia} value={descricaoDenuncia} onChange={e=>setDescricaoDenuncia(e.target.value)} placeholder="Explique o problema sem incluir dados pessoais." className="bg-surface-container-low rounded-lg p-3"/></label>
 <p className="text-xs text-on-surface-variant">{descricaoDenuncia.length}/500 · É necessário entrar na sua conta. A denúncia será analisada pela administração.</p>
 {erroDenuncia&&<p role="alert" className="text-error text-sm">{erroDenuncia}</p>}
 <button type="submit" disabled={enviandoDenuncia||!motivoDenuncia} className="bg-primary text-on-primary rounded-lg p-3 font-bold disabled:opacity-50">{enviandoDenuncia?"Enviando...":"Enviar denúncia"}</button>
 <button type="button" disabled={enviandoDenuncia} onClick={()=>{setAbrirDenuncia(false);setErroDenuncia("");}} className="rounded-lg p-2 text-on-surface-variant">Cancelar</button>
 </form>}
 </>}
 </section>
 </aside></div>
 {relacionados.length>0&&<section className="mt-space-xl"><h2 className="font-headline-md text-headline-md font-bold mb-space-md">Outros materiais da mesma categoria</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">{relacionados.map(m=><article key={m.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm"><div className="h-44 bg-surface-container"><Foto src={m.fotos?.[0]} alt={m.titulo}/></div><div className="p-space-md"><p className="text-sm text-primary">{m.bairro} · {m.cidade}</p><h3 className="font-bold text-lg line-clamp-2">{m.titulo}</h3><p className="text-primary font-bold mt-2">{preco(m)}</p><Link href={`/material/${encodeURIComponent(m.id)}`} className="block mt-3 text-center bg-primary text-on-primary rounded-lg py-2">Ver detalhes</Link></div></article>)}</div></section>}
 </>}
 </main>
 <footer className="bg-surface-container-low mt-space-xl"><div className="max-w-[1280px] mx-auto px-gutter py-space-xl flex flex-wrap justify-between gap-space-md"><div><div className="flex items-center gap-2 text-primary font-bold"><Icon nome="recycling"/>Obra Circular</div><p className="mt-2">Do desperdício à oportunidade · Coxim, MS</p></div><nav className="flex flex-wrap gap-4 text-primary"><Link href="/">Início</Link><Link href="/catalogo">Catálogo</Link><Link href="/anunciar">Anunciar</Link><Link href="/impacto">Impacto</Link></nav></div></footer>
 </div>;
}
