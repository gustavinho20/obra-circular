"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
const categorias = ["Tijolos e Alvenaria","Telhas e Coberturas","Madeiras e Vigas","Pisos e Revestimentos","Portas e Esquadrias","Outros Materiais"];
type Resultado = { identificado:boolean; material:string; categoria:string; titulo:string; descricao:string; caracteristicas:string[]; reaproveitamento:string[]; cuidados:string[] };
const campo = "w-full bg-surface-container-low rounded-lg px-space-md py-space-sm outline-none focus:ring-2 focus:ring-primary";
function Icon({nome}:{nome:string}) { return <span className="material-symbols-outlined" aria-hidden="true">{nome}</span>; }
export default function Page() {
 const router=useRouter();
 const [arquivo,setArquivo]=useState<File|null>(null);
 const imagemPreview=useRef<HTMLImageElement>(null);
 const [resultado,setResultado]=useState<Resultado|null>(null);
 const [erro,setErro]=useState("");
 const [ocupado,setOcupado]=useState(false);
 const [aceite,setAceite]=useState(false);
 const [transferindo,setTransferindo]=useState(false);
 const [revisado,setRevisado]=useState(false);
 const trava=useRef(false);
 const entrada=useRef<HTMLInputElement>(null);
 // Sincroniza a imagem do navegador sem atualizar estado dentro do efeito.
 useEffect(()=>{
  const imagem=imagemPreview.current;
  if(!arquivo||!imagem)return;
  const url=URL.createObjectURL(arquivo);
  imagem.src=url;
  return ()=>{URL.revokeObjectURL(url);};
 },[arquivo]);
 function selecionar(f?:File){
  if(trava.current||!f)return;
  setResultado(null);setErro("");setAceite(false);setRevisado(false);setArquivo(null);
  if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size===0||f.size>3*1024*1024){setErro("Escolha uma imagem JPG, PNG ou WEBP de até 3 MB.");return;}
  setArquivo(f);
 }
 async function analisar(){
  if(!arquivo||!aceite||trava.current)return;
  trava.current=true;setOcupado(true);setErro("");setResultado(null);setRevisado(false);
  try{
   const dados=new FormData();dados.append("imagem",arquivo);
   const resposta=await fetch("/api/identificar",{method:"POST",body:dados});
   if(resposta.status===401){router.push("/login");return;}
   const json=await resposta.json();
   if(!resposta.ok||!json.sucesso)throw new Error(typeof json.erro==="string"?json.erro:"Não foi possível analisar a imagem.");
   const r=json.resultado;
   if(!r||typeof r.identificado!=="boolean"||typeof r.material!=="string"||typeof r.titulo!=="string"||typeof r.descricao!=="string"||!categorias.includes(r.categoria)||![r.caracteristicas,r.reaproveitamento,r.cuidados].every(a=>Array.isArray(a)&&a.every(x=>typeof x==="string")))throw new Error("A IA retornou informações inválidas.");
   setResultado({...r,titulo:r.titulo.slice(0,70),descricao:r.descricao.slice(0,2000)});
  }catch(e){setErro(e instanceof Error?e.message:"Falha na análise. Tente novamente.");}
  finally{trava.current=false;setOcupado(false);}
 }
 async function usarNoAnuncio(){
   if(!resultado || !arquivo || !revisado || trava.current || !resultado.titulo.trim() || !resultado.descricao.trim())return;
   trava.current=true;setTransferindo(true);setErro("");
   try {
    const {data:{user},error}=await supabase.auth.getUser();
    if(error||!user){router.push("/login");return;}
    const dados={usuario:user.id,titulo:resultado.titulo.trim(),descricao:resultado.descricao.trim(),categoria:resultado.categoria,criadoEm:Date.now()};
    const chave="obra-circular:rascunho-ia";
    sessionStorage.setItem(chave,JSON.stringify(dados));
    try {
     const imagem=await new Promise<string>((resolve,reject)=>{
      const leitor=new FileReader();leitor.onload=()=>typeof leitor.result==="string"?resolve(leitor.result):reject(new Error("Foto inválida"));leitor.onerror=()=>reject(new Error("Falha ao ler foto"));leitor.onabort=()=>reject(new Error("Leitura cancelada"));leitor.readAsDataURL(arquivo);
     });
     sessionStorage.setItem(chave,JSON.stringify({...dados,imagem}));
    }catch{/* A foto pode ser selecionada novamente no formulário. */}
    router.push("/anunciar");
   }catch{setErro("Não foi possível transferir as sugestões. Verifique se o navegador permite armazenamento temporário.");}
   finally{trava.current=false;setTransferindo(false);}
 }
 return <div className="bg-surface font-body-md text-on-surface antialiased min-h-screen">
<header className={"fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(21,128,61,0.06)]"}>
<div className={"h-20 max-w-[1280px] mx-auto px-gutter flex items-center justify-between gap-space-md"}>
<div className={"flex items-center gap-space-md shrink-0"}>
<div className={"flex items-center gap-space-sm"}>
<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
<span className="material-symbols-outlined text-[28px]">recycling</span>
</div>
<div className={"flex flex-col"}>
<span className={"font-title-md text-title-md text-primary tracking-tight"}>{"Obra Circular"}</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Do desperdício à oportunidade"}</span>
</div>
</div>
<div className={"hidden xl:flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"}>
<span className={"material-symbols-outlined text-[16px] text-primary"}>{"location_on"}</span>
<span className={"font-label-md text-label-md text-on-surface font-semibold"}>{"Coxim, MS"}</span>
<span className={"material-symbols-outlined text-[14px] text-outline"}>{"keyboard_arrow_down"}</span>
</div>
</div>
<div className={"hidden lg:flex items-center flex-1 max-w-md mx-space-sm"}>
<div className={"relative w-full flex items-center bg-surface-container-low rounded-lg px-space-sm py-1.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d]"}>
<span className={"material-symbols-outlined text-outline mr-space-xs text-[20px]"}>{"search"}</span>
<input className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} placeholder={"Buscar sobras, tijolos, telhas em Coxim..."} type={"text"} disabled />
<button className={"flex items-center gap-1 bg-surface-container-high px-space-xs py-1 rounded text-primary hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0"} title={"Busca inteligente por imagem"} type={"button"} disabled>
<span className={"material-symbols-outlined text-[16px]"}>{"photo_camera"}</span>
<span className={"font-label-sm text-label-sm"}>{"IA"}</span>
</button>
</div>
</div>
<nav className={"hidden md:flex items-center gap-space-xs"} data-active-classes={"bg-primary-container text-on-primary font-semibold rounded-lg"}>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"inicio"} href={"/"}>{"Início"}</a>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"catalogo-de-materiais"} href={"/catalogo"}>{"Catálogo de Materiais"}</a>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"painel-de-impacto"} href={"/impacto"}>{"Painel de Impacto"}</a>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"meus-anuncios"} href={"/painel"}>{"Meus Anúncios"}</a>
</nav>
<div className={"flex items-center gap-space-sm shrink-0"}>
<a className={"hidden sm:flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-2 rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.2)]"} data-path={"novo-anuncio"} href={"/anunciar"}>
<span className={"material-symbols-outlined text-[18px]"}>{"add_circle"}</span>
<span>{"Anunciar Materiais"}</span>
</a>
<a href="/painel" className="text-primary font-semibold">Minha conta</a></div></div></header>
<main className="w-full pt-20 bg-surface min-h-screen">
<section className="max-w-[1280px] w-full mx-auto px-gutter py-space-xl flex flex-col gap-space-lg">
<div><p className="text-primary font-semibold uppercase tracking-wider flex items-center gap-2"><Icon nome="auto_awesome"/>Obra Circular AI Vision · Coxim, MS</p><h1 className="font-headline-lg text-headline-lg">Identificação Inteligente de Materiais</h1><p className="text-on-surface-variant mt-2">Envie uma fotografia da sobra de obra e receba sugestões para seu anúncio.</p></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
<section className="lg:col-span-6 bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md">
<div className="flex flex-wrap justify-between items-center gap-2"><h2 className="font-title-md text-title-md flex items-center gap-2"><Icon nome="photo_camera"/>Fotografia do Material</h2><span role="status" className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-sm">{ocupado?"Analisando...":resultado?"Análise concluída":arquivo?"Foto selecionada":"Aguardando fotografia"}</span></div>
<div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low flex items-center justify-center">{arquivo?<img ref={imagemPreview} alt="Fotografia selecionada" className="w-full h-full object-contain"/>:<div className="text-center text-on-surface-variant"><span className="material-symbols-outlined text-5xl">add_photo_alternate</span><p>Selecione uma foto do material</p></div>}</div>
<div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();selecionar(e.dataTransfer.files[0]);}} className="bg-surface-container-low rounded-xl p-space-md flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold">Arraste uma foto ou selecione um arquivo</p><p className="text-sm">JPG, PNG ou WEBP · até 3 MB</p></div><input ref={entrada} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={ocupado||transferindo} onChange={e=>{selecionar(e.target.files?.[0]);e.target.value="";}}/><button type="button" disabled={ocupado||transferindo} onClick={()=>entrada.current?.click()} className="bg-surface-container-lowest text-primary rounded-lg px-4 py-2 font-semibold disabled:opacity-50">Selecionar arquivo</button></div>
{arquivo&&<p className="text-sm break-all">{arquivo.name}</p>}
<label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={aceite} disabled={ocupado||transferindo} onChange={e=>setAceite(e.target.checked)} className="mt-1 accent-green-700"/><span>Autorizo o envio desta foto ao Google Gemini para análise. Não incluo pessoas, documentos ou dados pessoais. Na camada gratuita, o conteúdo pode ser usado pelo fornecedor para melhorar seus serviços.</span></label>
<button type="button" onClick={()=>void analisar()} disabled={!arquivo||!aceite||ocupado||transferindo} className="bg-primary text-on-primary rounded-lg py-3 font-bold flex items-center justify-center gap-2 disabled:opacity-50"><Icon nome="auto_awesome"/>{ocupado?"Analisando fotografia...":"Identificar com IA"}</button>
{erro&&<p role="alert" className="bg-red-50 text-red-800 rounded-lg p-3">{erro}</p>}
</section>
<section className="lg:col-span-6 flex flex-col gap-space-md"><div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md"><h2 className="font-headline-sm text-headline-sm flex gap-2 items-center"><Icon nome="psychology"/>Sugestão da Inteligência Artificial</h2>
{!resultado?<p role="status" className="p-6 rounded-lg bg-surface-container-low text-on-surface-variant">{ocupado?"A IA está analisando sua fotografia.":"Os resultados da análise aparecerão aqui."}</p>:<>
<p className="text-primary font-semibold">{resultado.identificado?resultado.material:"Não foi possível identificar o material com segurança."}</p>
<label className="flex flex-col gap-1">Título sugerido<input className={campo} maxLength={70} value={resultado.titulo} disabled={transferindo} onChange={e=>{setResultado({...resultado,titulo:e.target.value});setRevisado(false);}}/></label>
<label className="flex flex-col gap-1">Categoria<select className={campo} value={resultado.categoria} disabled={transferindo} onChange={e=>{setResultado({...resultado,categoria:e.target.value});setRevisado(false);}}>{categorias.map(c=><option key={c}>{c}</option>)}</select></label>
<label className="flex flex-col gap-1">Descrição sugerida<textarea className={campo} rows={5} maxLength={2000} value={resultado.descricao} disabled={transferindo} onChange={e=>{setResultado({...resultado,descricao:e.target.value});setRevisado(false);}}/></label>
{([ ["Características visíveis",resultado.caracteristicas],["Possibilidades de reaproveitamento",resultado.reaproveitamento],["Cuidados recomendados",resultado.cuidados]] as [string,string[]][]).map(([titulo,itens])=><div key={titulo}><h3 className="font-bold">{titulo}</h3>{itens.length?<ul className="list-disc pl-5 text-on-surface-variant">{itens.map((item,i)=><li key={i}>{item}</li>)}</ul>:<p className="text-sm">Nenhuma informação sugerida.</p>}</div>)}
<label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={revisado} disabled={transferindo} onChange={e=>setRevisado(e.target.checked)} className="mt-1 accent-green-700"/><span>Revisei as sugestões e confirmo que os dados correspondem ao material. Sei que a IA não certifica sua segurança.</span></label>
 <button type="button" onClick={()=>void usarNoAnuncio()} disabled={transferindo||ocupado||!revisado||!resultado.titulo.trim()||!resultado.descricao.trim()} className="bg-primary text-on-primary rounded-lg py-3 font-bold flex items-center justify-center gap-2 disabled:opacity-50"><Icon nome="check_circle"/>{transferindo?"Preparando anúncio...":"Confirmar e usar no anúncio"}</button>
 <p className="text-sm text-on-surface-variant">Título, descrição, categoria e, quando possível, a foto serão transferidos. Nenhum anúncio será publicado automaticamente.</p>
</>}
</div><div className="bg-secondary-fixed text-on-secondary-fixed rounded-xl p-space-md flex items-start gap-3"><Icon nome="warning"/><p><strong>Aviso importante:</strong> A análise por IA é uma sugestão e não certifica qualidade, resistência ou segurança. Confira pessoalmente as informações. Não reutilize materiais perigosos ou contaminados.</p></div></section>
</div></section></main>
<footer className={"w-full bg-surface-container-low mt-space-xl"}>
<div className={"max-w-[1280px] mx-auto px-gutter py-space-xl"}>
<div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-lg"}>
<div className={"lg:col-span-2 flex flex-col gap-space-sm"}>
<div className={"flex items-center gap-space-sm"}>
<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
<span className="material-symbols-outlined text-[28px]">recycling</span>
</div>
<span className={"font-headline-sm text-headline-sm text-primary font-bold"}>{"Obra Circular"}</span>
</div>
<p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>{"Pioneirismo em economia circular para a construção civil de Coxim e Bacia do Alto Taquari. Transformando sobras construtivas em novas oportunidades econômicas e preservando os recursos naturais pantaneiros."}</p>
<div className={"flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-lg w-fit mt-space-xs"}>
<span className={"material-symbols-outlined text-primary text-[18px]"}>{"verified_user"}</span>
<span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>{"Projeto de economia circular local"}</span>
</div>
</div>
<div className={"flex flex-col gap-space-sm"}>
<span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Categorias em Destaque"}</span>
<ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Tijolos & Alvenaria"}</span>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Telhas & Coberturas"}</span>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Madeiras de Reuso"}</span>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Pisos & Revestimentos"}</span>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Portas & Esquadrias"}</span>
</li>
</ul>
</div>
<div className={"flex flex-col gap-space-sm"}>
<span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Plataforma"}</span>
<ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}>
<li>
<a className={"hover:text-primary transition-colors"} href={"/catalogo"}>{"Catálogo de Materiais"}</a>
</li>
<li>
<a className={"hover:text-primary transition-colors"} href={"/impacto"}>{"Painel de Descarbonização"}</a>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Regulamentação de Descarte"}</span>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Termos de Doação e Venda"}</span>
</li>
<li>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Guia do Construtor Consciente"}</span>
</li>
</ul>
</div>
<div className={"flex flex-col gap-space-sm"}>
<span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Central de Apoio"}</span>
<p className={"font-body-md text-body-md text-on-surface-variant"}>{"Dúvidas sobre coleta, triagem ou anúncio de lotes em Coxim, MS:"}</p>
<span className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-sm py-2 rounded-lg font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.04)]"} aria-disabled={"true"} title={"Contato indisponível nesta demonstração"}>Contato indisponível</span>
<span className={"font-label-sm text-label-sm text-outline"}>{"Canal ainda não disponível"}</span>
</div>
</div>
<div className={"pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm"}>
<p>{"© 2026 Obra Circular · Coxim / Mato Grosso do Sul. Todos os direitos reservados."}</p>
<div className={"flex items-center gap-space-md"}>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Privacidade"}</span>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Termos de Uso"}</span>
<span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Segurança Ambiental"}</span>
</div>
</div>
</div>
</footer>
</div>;
}
