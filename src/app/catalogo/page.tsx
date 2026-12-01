"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Material = { id:string; titulo:string; descricao:string; categoria:string; condicao:string; quantidade:number; unidade:string; modalidade:string; preco:number|null; cidade:string; bairro:string; fotos:string[]; criado_em:string };
const modos = [["todos","Todos"],["doacao","Doações gratuitas"],["venda","Venda"],["troca","Troca / Permuta"]];
const rotulos: Record<string,string> = {venda:"Venda",doacao:"Doação",troca:"Troca"};
const moeda = (n:number) => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const normalizar = (s:string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const campo = "w-full bg-surface-container-low p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-primary";
const porPagina = 6;

// Cada card consulta e altera apenas o favorito do usuário autenticado.
function BotaoFavorito({id}:{id:string}) {
 const router=useRouter();
 const [favorito,setFavorito]=useState(false);
 const [pronto,setPronto]=useState(false);
 const [salvando,setSalvando]=useState(false);
 const [erro,setErro]=useState("");
 const trava=useRef(false);
 useEffect(()=>{
  let ativo=true;
  async function consultar(){
   try {
    const {data:{user},error:authError}=await supabase.auth.getUser();
    if(!ativo)return;
    if(!user){setFavorito(false);return;}
    if(authError)throw authError;
    const {data,error}=await supabase.from("favoritos").select("id").eq("usuario_id",user.id).eq("material_id",id).maybeSingle();
    if(error)throw error;
    if(ativo)setFavorito(Boolean(data));
   }catch{if(ativo)setErro("Não foi possível consultar o favorito. Tente clicar novamente.");}
   finally{if(ativo)setPronto(true);}
  }
  void consultar();
  return ()=>{ativo=false;};
 },[id]);
 async function alternar(){
  if(trava.current||!pronto)return;
  trava.current=true;setSalvando(true);setErro("");
  try {
   const {data:{user},error:authError}=await supabase.auth.getUser();
   if(!user){router.push("/login");return;}
   if(authError)throw authError;
   const {data:existente,error:consultaErro}=await supabase.from("favoritos").select("id").eq("usuario_id",user.id).eq("material_id",id).maybeSingle();
   if(consultaErro)throw consultaErro;
   if(existente){
    const {error}=await supabase.from("favoritos").delete().eq("usuario_id",user.id).eq("material_id",id);
    if(error)throw error;
    setFavorito(false);
   }else{
    const {error}=await supabase.from("favoritos").insert({usuario_id:user.id,material_id:id});
    if(error && error.code!=="23505")throw error;
    setFavorito(true);
   }
  }catch{setErro("Não foi possível atualizar o favorito. Tente novamente.");}
  finally{trava.current=false;setSalvando(false);}
 }
 return <>
  <button type="button" onClick={alternar} disabled={!pronto||salvando} aria-pressed={favorito} aria-label={favorito?"Remover dos favoritos":"Adicionar aos favoritos"} title={salvando?"Salvando...":favorito?"Remover dos favoritos":"Adicionar aos favoritos"} className={`absolute top-2.5 right-2.5 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center disabled:opacity-60 ${favorito?"text-red-600":"text-gray-700"}`}><span aria-hidden="true" className="material-symbols-outlined text-[24px]" style={{fontVariationSettings:favorito?"'FILL' 1":"'FILL' 0"}}>favorite</span></button>
  {erro&&<p role="alert" className="absolute top-14 right-2 left-2 z-10 bg-white text-red-700 text-xs p-2 rounded shadow">{erro}</p>}
 </>;
}

export default function Catalogo() {
 const [materiais,setMateriais]=useState<Material[]>([]);
 const [carregando,setCarregando]=useState(true);
 const [erro,setErro]=useState("");
 const [tentativa,setTentativa]=useState(0);
 const [busca,setBusca]=useState("");
 const [modalidade,setModalidade]=useState("todos");
 const [categoria,setCategoria]=useState("");
 const [condicao,setCondicao]=useState("");
 const [bairro,setBairro]=useState("");
 const [preco,setPreco]=useState("");
 const [ordem,setOrdem]=useState("recentes");
 const [pagina,setPagina]=useState(1);
 const [lista,setLista]=useState(false);
 useEffect(()=>{
  let ativo=true;
  async function carregar(){
   try {
    const resultados:Material[]=[];
    for(let inicio=0;;inicio+=100){
     const {data,error}=await supabase.from("materiais").select("id,titulo,descricao,categoria,condicao,quantidade,unidade,modalidade,preco,cidade,bairro,fotos,criado_em").eq("status","disponivel").eq("moderacao","visivel").order("criado_em",{ascending:false}).order("id",{ascending:true}).range(inicio,inicio+99);
     if(!ativo)return;
     if(error)throw error;
     resultados.push(...(data as Material[]));
     if(data.length<100)break;
    }
    if(ativo){setMateriais(resultados);setErro("");}
   }catch{if(ativo)setErro("Não foi possível carregar os materiais. Tente novamente.");}
   finally{if(ativo)setCarregando(false);}
  }
  void carregar();return ()=>{ativo=false;};
 },[tentativa]);
 const opcoes=(chave:"categoria"|"condicao"|"bairro")=>Array.from(new Set(materiais.map(m=>m[chave]))).sort((a,b)=>a.localeCompare(b,"pt-BR"));
 const filtrados=materiais.filter(m=>(!busca.trim() || normalizar(m.titulo+" "+m.descricao+" "+m.categoria).includes(normalizar(busca.trim()))) && (modalidade==="todos"||m.modalidade===modalidade) && (!categoria||m.categoria===categoria) && (!condicao||m.condicao===condicao) && (!bairro||m.bairro===bairro) && (!preco || (m.preco!==null && Number(m.preco)<=Number(preco))));
 if(ordem==="menor")filtrados.sort((a,b)=>(a.preco===null?Infinity:Number(a.preco))-(b.preco===null?Infinity:Number(b.preco)));
 if(ordem==="doacoes")filtrados.sort((a,b)=>Number(b.modalidade==="doacao")-Number(a.modalidade==="doacao"));
 const totalPaginas=Math.max(1,Math.ceil(filtrados.length/porPagina));
 const atual=Math.min(pagina,totalPaginas);
 const visiveis=filtrados.slice((atual-1)*porPagina,atual*porPagina);
 function limpar(){setBusca("");setModalidade("todos");setCategoria("");setCondicao("");setBairro("");setPreco("");setOrdem("recentes");setPagina(1);}
 return <div className="bg-surface font-body-md text-on-surface antialiased" onChange={()=>setPagina(1)}>
<header className={"fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(21,128,61,0.06)]"}><div className={"h-20 max-w-[1280px] mx-auto px-gutter flex items-center justify-between gap-space-md"}><div className={"flex items-center gap-space-md shrink-0"}><div className={"flex items-center gap-space-sm"}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
  <span className="material-symbols-outlined text-[28px]">
    recycling
  </span>
</div><div className={"flex flex-col"}><span className={"font-title-md text-title-md text-primary tracking-tight"}>{"Obra Circular"}</span><span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Do desperdício à oportunidade"}</span></div></div><div className={"hidden xl:flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"}><span className={"material-symbols-outlined text-[16px] text-primary"}>{"location_on"}</span><span className={"font-label-md text-label-md text-on-surface font-semibold"}>{"Coxim, MS"}</span><span className={"material-symbols-outlined text-[14px] text-outline"}>{"keyboard_arrow_down"}</span></div></div><div className={"hidden lg:flex items-center flex-1 max-w-md mx-space-sm"}><div className={"relative w-full flex items-center bg-surface-container-low rounded-lg px-space-sm py-1.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d]"}><span className={"material-symbols-outlined text-outline mr-space-xs text-[20px]"}>{"search"}</span><input className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} placeholder={"Buscar sobras, tijolos, telhas em Coxim..."} type={"text"} aria-label="Pesquisar materiais" value={busca} onChange={e=>setBusca(e.target.value)} /><button className={"flex items-center gap-1 bg-surface-container-high px-space-xs py-1 rounded text-primary hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0"} title={"Busca inteligente por imagem"} type={"button"} disabled><span className={"material-symbols-outlined text-[16px]"}>{"photo_camera"}</span><span className={"font-label-sm text-label-sm"}>{"IA"}</span></button></div></div><nav className={"hidden md:flex items-center gap-space-xs"} data-active-classes={"bg-primary-container text-on-primary font-semibold rounded-lg"}><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"inicio"} href={"/"}>{"Início"}</a><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"catalogo-de-materiais"} href={"/catalogo"}>{"Catálogo de Materiais"}</a><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"painel-de-impacto"} href={"/impacto"}>{"Painel de Impacto"}</a><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"meus-anuncios"} href={"/painel"}>{"Meus Anúncios"}</a></nav><div className={"flex items-center gap-space-sm shrink-0"}><a className={"hidden sm:flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-2 rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.2)]"} data-path={"novo-anuncio"} href={"/anunciar"}><span className={"material-symbols-outlined text-[18px]"}>{"add_circle"}</span><span>{"Anunciar Materiais"}</span></a><a href={"/painel"} className="flex items-center gap-1 text-primary font-semibold"><span className="material-symbols-outlined">account_circle</span>Minha conta</a></div></div></header>
<main className="w-full pt-20 min-h-screen"><div className="max-w-[1280px] mx-auto px-gutter py-space-md flex flex-col gap-space-lg">
<section className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-lg shadow-sm">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div><p className="text-primary font-label-sm uppercase tracking-wider font-bold">Circuito Regional Coxim • Pantanal</p><h1 className="font-headline-lg text-headline-lg tracking-tight">Catálogo de Materiais Excedentes em Coxim, MS</h1><p className="text-on-surface-variant mt-2" role="status">{carregando?"Carregando anúncios...":erro?"Catálogo indisponível no momento":`${filtrados.length} de ${materiais.length} anúncios disponíveis`}</p></div>
<div className="flex items-center bg-surface-container-lowest rounded-lg p-3 shadow-sm gap-2"><span className="material-symbols-outlined text-primary">search</span><input aria-label="Buscar no catálogo" className="bg-transparent outline-none w-full" placeholder="Buscar tijolo, porcelanato, telha..." value={busca} onChange={e=>setBusca(e.target.value)}/><button type="button" aria-label="Limpar pesquisa" onClick={()=>{setBusca("");setPagina(1);}}><span className="material-symbols-outlined">close</span></button></div>
</div><div className="flex flex-wrap gap-space-xs mt-space-md">{modos.map(([valor,label])=><button key={valor} type="button" aria-pressed={modalidade===valor} onClick={()=>{setModalidade(valor);setPagina(1);}} className={`px-3 py-1.5 rounded-full font-label-md ${modalidade===valor?"bg-primary text-on-primary":"bg-surface-container hover:bg-surface-container-high"}`}>{label} ({carregando||erro?"—":materiais.filter(m=>valor==="todos"||m.modalidade===valor).length})</button>)}</div></section>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
<aside className="lg:col-span-3 flex flex-col gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
<div className="flex justify-between items-center"><h2 className="font-title-md text-title-md flex gap-1 items-center"><span className="material-symbols-outlined text-primary">tune</span>Filtros Avançados</h2><button onClick={limpar} className="text-primary text-sm underline">Limpar tudo</button></div>
<label className="flex flex-col gap-1 font-semibold">Modalidade<select className={campo} value={modalidade} onChange={e=>setModalidade(e.target.value)}>{modos.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
{([{chave:"categoria",label:"Categorias de Obra",valor:categoria,set:setCategoria},{chave:"bairro",label:"Bairros de Coxim",valor:bairro,set:setBairro},{chave:"condicao",label:"Condição dos Materiais",valor:condicao,set:setCondicao}] as const).map(f=><label key={f.chave} className="flex flex-col gap-1 font-semibold">{f.label}<select className={campo} value={f.valor} onChange={e=>f.set(e.target.value)}><option value="">Todos</option>{opcoes(f.chave).map(v=><option key={v}>{v}</option>)}</select></label>)}
<label className="flex flex-col gap-1 font-semibold">Preço total máximo (R$)<input className={campo} type="number" min="0" step="0.01" placeholder="Sem limite" value={preco} onChange={e=>setPreco(e.target.value)}/></label>
<label className="flex flex-col gap-1 font-semibold">Ordenar listagem<select className={campo} value={ordem} onChange={e=>setOrdem(e.target.value)}><option value="recentes">Mais recentes</option><option value="menor">Menor preço primeiro</option><option value="doacoes">Doações primeiro</option></select></label>
</aside>
<section className="lg:col-span-9 flex flex-col gap-space-lg">
<div className="flex flex-wrap items-center justify-between gap-2 bg-surface-container-low p-space-md rounded-xl"><div><h2 className="font-semibold">Materiais disponíveis em Coxim</h2><p className="text-sm text-on-surface-variant">Confira as condições com o anunciante antes da retirada.</p></div><div className="flex gap-2"><button type="button" aria-label="Visualização em grade" aria-pressed={!lista} onClick={()=>setLista(false)} className={`p-2 rounded-lg ${!lista?"bg-surface-container-lowest text-primary":""}`}><span className="material-symbols-outlined">grid_view</span></button><button type="button" aria-label="Visualização em lista" aria-pressed={lista} onClick={()=>setLista(true)} className={`p-2 rounded-lg ${lista?"bg-surface-container-lowest text-primary":""}`}><span className="material-symbols-outlined">view_list</span></button></div></div>
{carregando?<p className="p-8 text-center" role="status">Carregando materiais...</p>:erro?<div role="alert" className="p-8 bg-surface-container-lowest rounded-xl text-center"><p>{erro}</p><button className="text-primary underline mt-3" onClick={()=>{setCarregando(true);setErro("");setTentativa(t=>t+1);}}>Tentar novamente</button></div>:!filtrados.length?<div className="p-10 text-center bg-surface-container-lowest rounded-xl"><span className="material-symbols-outlined text-4xl text-primary">inventory_2</span><h3 className="font-bold mt-2">Nenhum material encontrado</h3><p className="mt-2">{materiais.length?"Tente alterar os filtros ou a pesquisa.":"Ainda não existem anúncios disponíveis."}</p><button onClick={limpar} className="text-primary underline mt-4">Limpar filtros</button></div>:<>
<div className={`grid gap-space-md ${lista?"grid-cols-1":"grid-cols-1 md:grid-cols-2 xl:grid-cols-3"}`}>
{visiveis.map(m=><article key={m.id} className={`bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md flex ${lista?"flex-col sm:flex-row":"flex-col"} group`}>
<div className={`relative h-48 overflow-hidden bg-surface-container ${lista?"sm:w-56 shrink-0":"w-full"}`}>{m.fotos?.[0]?<img src={m.fotos[0]} alt={m.titulo} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>:<div className="h-full flex items-center justify-center text-outline"><span className="material-symbols-outlined text-4xl">image</span></div>}
<BotaoFavorito id={m.id}/><span className={`absolute top-2.5 left-2.5 px-3 py-1 rounded-full text-sm font-bold ${m.modalidade==="doacao"?"bg-primary text-on-primary":m.modalidade==="venda"?"bg-secondary text-on-secondary":"bg-secondary-container text-on-secondary-container"}`}>{rotulos[m.modalidade]||m.modalidade}</span><span className="absolute bottom-2.5 right-2.5 bg-black/70 text-white px-2 py-1 rounded text-sm">{Number(m.quantidade).toLocaleString("pt-BR")} {m.unidade}</span></div>
<div className="p-space-md flex flex-col flex-1 gap-space-sm justify-between"><div><p className="text-primary text-sm flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">location_on</span>{m.bairro} · {m.cidade}</p><p className="text-xs text-outline mt-1">{m.categoria}</p><h3 className="font-headline-sm text-headline-sm font-bold line-clamp-2">{m.titulo}</h3><p className="text-on-surface-variant line-clamp-2 mt-1">{m.descricao}</p><p className="text-sm mt-2">{m.condicao}</p></div><div><p className="font-title-md text-title-md text-primary font-bold">{m.modalidade==="doacao"?"Gratuito":m.modalidade==="troca"?"A combinar":m.preco!==null?moeda(Number(m.preco)):"Valor não informado"}</p>{m.modalidade==="venda"&&<p className="text-xs text-outline">Preço total do lote</p>}<a href={`/material/${encodeURIComponent(m.id)}`} className="mt-3 flex items-center justify-center gap-2 bg-primary text-on-primary py-2.5 rounded-lg font-semibold hover:opacity-90">Ver Detalhes<span className="material-symbols-outlined text-[18px]">arrow_forward</span></a></div></div></article>)}
</div><div className="flex flex-wrap justify-between items-center gap-3"><p className="text-on-surface-variant">Mostrando {(atual-1)*porPagina+1}–{Math.min(atual*porPagina,filtrados.length)} de {filtrados.length} materiais</p><div className="flex items-center gap-2"><button disabled={atual===1} onClick={()=>setPagina(atual-1)} className="bg-surface-container p-2 rounded disabled:opacity-40">Anterior</button><span>{atual} / {totalPaginas}</span><button disabled={atual===totalPaginas} onClick={()=>setPagina(atual+1)} className="bg-surface-container p-2 rounded disabled:opacity-40">Próxima</button></div></div></>}
</section></div>
<section className="rounded-2xl bg-gradient-to-r from-primary to-primary-container text-on-primary p-space-lg flex flex-col md:flex-row justify-between gap-space-md items-center"><div><h2 className="font-headline-md text-headline-md font-bold">Tem sobras acumulando espaço na sua obra?</h2><p>Venda, troque ou doe materiais em Coxim.</p></div><a href="/anunciar" className="bg-surface-container-lowest text-primary rounded-lg px-5 py-3 font-bold shrink-0">Anunciar gratuitamente</a></section>
</div></main>
<footer className={"w-full bg-surface-container-low mt-space-xl"}><div className={"max-w-[1280px] mx-auto px-gutter py-space-xl"}><div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-lg"}><div className={"lg:col-span-2 flex flex-col gap-space-sm"}><div className={"flex items-center gap-space-sm"}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
  <span className="material-symbols-outlined text-[28px]">
    recycling
  </span>
</div><span className={"font-headline-sm text-headline-sm text-primary font-bold"}>{"Obra Circular"}</span></div><p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>{"Pioneirismo em economia circular para a construção civil de Coxim e Bacia do Alto Taquari. Transformando sobras construtivas em novas oportunidades econômicas e preservando os recursos naturais pantaneiros."}</p><div className={"flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-lg w-fit mt-space-xs"}><span className={"material-symbols-outlined text-primary text-[18px]"}>{"verified_user"}</span><span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>{"Projeto de economia circular local"}</span></div></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Categorias em Destaque"}</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Tijolos & Alvenaria"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Telhas & Coberturas"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Madeiras de Reuso"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Pisos & Revestimentos"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Portas & Esquadrias"}</a></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Plataforma"}</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><a className={"hover:text-primary transition-colors"} href={"/catalogo"}>{"Catálogo de Materiais"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Painel de Descarbonização"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Regulamentação de Descarte"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Termos de Doação e Venda"}</a></li><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Guia do Construtor Consciente"}</a></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Central de Apoio"}</span><p className={"font-body-md text-body-md text-on-surface-variant"}>{"Dúvidas sobre coleta, triagem ou anúncio de lotes em Coxim, MS:"}</p><span className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-sm py-2 rounded-lg font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.04)]"} title={"Contato indisponível na demonstração"} aria-disabled={"true"}><span className={"material-symbols-outlined text-[20px]"}>{"chat"}</span><span>{"Contato a configurar"}</span></span><span className={"font-label-sm text-label-sm text-outline"}>{"Atendimento: Seg a Sex, 07:30 às 17:00"}</span></div></div><div className={"pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm"}><p>{"© 2026 Obra Circular · Coxim / Mato Grosso do Sul. Todos os direitos reservados."}</p><div className={"flex items-center gap-space-md"}><a className={"hover:text-primary transition-colors"} href={"#"}>{"Privacidade"}</a><a className={"hover:text-primary transition-colors"} href={"#"}>{"Termos de Uso"}</a><a className={"hover:text-primary transition-colors"} href={"#"}>{"Segurança Ambiental"}</a></div></div></div></footer>

</div>;
}
