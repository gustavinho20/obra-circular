"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const categorias = [["Tijolos e Alvenaria","view_in_ar"],["Telhas e Coberturas","roofing"],["Madeiras e Vigas","forest"],["Pisos e Revestimentos","grid_view"],["Portas e Esquadrias","door_front"],["Outros Materiais","category"]];
const campo = "w-full bg-surface-container-low px-space-md py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary";
const card = "bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col gap-space-md";
const moeda = (n: number) => n.toLocaleString("pt-BR", {style:"currency",currency:"BRL"});
const tipos: Record<string,string> = {"image/jpeg":"jpg","image/png":"png","image/webp":"webp"};

// A prévia sincroniza a imagem do DOM com o arquivo selecionado.
// A URL temporária é liberada quando a foto muda ou sai da tela.
function PreviaFoto({ arquivo, alt }: { arquivo: File; alt: string }) {
  const imagem = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const elemento = imagem.current;
    if (!elemento) return;
    const url = URL.createObjectURL(arquivo);
    elemento.src = url;
    return () => {
      elemento.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [arquivo]);
  return <img ref={imagem} alt={alt} className="w-full h-full object-cover" />;
}

export default function AnunciarPage() {
  const router = useRouter();
  const [usuario,setUsuario] = useState<string|null>(null);
  const [carregando,setCarregando] = useState(true);
  const [erro,setErro] = useState("");
  const [ocupado,setOcupado] = useState(false);
  const trava = useRef(false);
  const [titulo,setTitulo] = useState("");
  const [descricao,setDescricao] = useState("");
  const [categoria,setCategoria] = useState("");
  const [condicao,setCondicao] = useState("");
  const [quantidade,setQuantidade] = useState("");
  const [unidade,setUnidade] = useState("unidade");
  const [modalidade,setModalidade] = useState("venda");
  const [preco,setPreco] = useState("");
  const [troca,setTroca] = useState("");
  const [bairro,setBairro] = useState("");
  const [fotos,setFotos] = useState<File[]>([]);
  const [aceite,setAceite] = useState(false);
  const [avisoIA,setAvisoIA] = useState("");
  useEffect(() => {
    let ativo = true;
    async function verificar() {
      try {
        const {data,error} = await supabase.auth.getUser();
        if (!ativo) return;
        if (!data.user) {router.replace("/login"); return;}
        if (error) throw error;
        setUsuario(data.user.id);
        // Rascunho local de uso único, vinculado à conta e válido por 30 minutos.
        try {
          const chave="obra-circular:rascunho-ia";
          const bruto=sessionStorage.getItem(chave);
          if(bruto){
            sessionStorage.removeItem(chave);
            const r=JSON.parse(bruto);
            if(r.usuario===data.user.id && typeof r.criadoEm==="number" && Date.now()-r.criadoEm>=0 && Date.now()-r.criadoEm<=30*60*1000 && typeof r.titulo==="string" && typeof r.descricao==="string" && categorias.some(([nome])=>nome===r.categoria)){
              setTitulo(r.titulo.slice(0,70));setDescricao(r.descricao.slice(0,2000));setCategoria(r.categoria);
              let fotoImportada=false;
              if(typeof r.imagem==="string" && r.imagem.length<=4*1024*1024+128){
                try {
                  const partes=/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(r.imagem);
                  if(partes){
                    const bin=atob(partes[2]);
                    if(bin.length>0&&bin.length<=3*1024*1024){
                      const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
                      setFotos([new File([bytes],`material-ia.${tipos[partes[1]]}`,{type:partes[1]})]);fotoImportada=true;
                    }
                  }
                }catch{/* O usuário poderá selecionar a foto manualmente. */}
              }
              setAvisoIA(fotoImportada?"Sugestões e fotografia importadas. Revise os dados e complete os campos restantes.":"Sugestões importadas. Selecione a fotografia novamente e complete os campos restantes.");
            }
          }
        }catch{setAvisoIA("Não foi possível recuperar o rascunho da IA. Você pode preencher o anúncio manualmente.");}
      } catch { if(ativo) setErro("Não foi possível verificar sua sessão. Recarregue a página."); }
      finally {if(ativo) setCarregando(false);}
    }
    void verificar();
    return () => {ativo=false;};
  },[router]);

  function adicionar(arquivos: FileList | null) {
    const novos = Array.from(arquivos ?? []);
    if (fotos.length + novos.length > 6) {setErro("Escolha no máximo 6 fotos.");return;}
    if (novos.some(f => !tipos[f.type] || f.size > 5*1024*1024 || f.size === 0)) {setErro("Use JPG, PNG ou WEBP de até 5 MB por foto.");return;}
    setErro(""); setFotos(ant => [...ant,...novos]);
  }

  async function publicar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(trava.current || !usuario) return;
    setErro("");
    const qtd=Number(quantidade);
    const valor=Number(preco.trim().replace(",","."));
    if(!titulo.trim() || !descricao.trim() || !categoria || !condicao || !bairro || !aceite || !fotos.length || !Number.isFinite(qtd) || qtd<=0 || (modalidade==="venda" && (!Number.isFinite(valor)||valor<=0||valor>99999999.99)) || (modalidade==="troca" && !troca.trim())) {setErro("Confira os campos obrigatórios, a quantidade, o valor e as fotos.");return;}
    trava.current=true; setOcupado(true);
    const enviados:string[]=[];
    let salvo=false;
    try {
      const {data:auth,error:authError}=await supabase.auth.getUser();
      if(authError || auth.user?.id!==usuario) throw new Error("Sessão expirada. Entre novamente.");
      const urls:string[]=[];
      for(const foto of fotos) {
        const caminho=`${usuario}/${crypto.randomUUID()}.${tipos[foto.type]}`;
        const {error}=await supabase.storage.from("materiais-fotos").upload(caminho,foto,{contentType:foto.type,upsert:false});
        if(error) throw error;
        enviados.push(caminho);
        urls.push(supabase.storage.from("materiais-fotos").getPublicUrl(caminho).data.publicUrl);
      }
      const {error}=await supabase.from("materiais").insert({usuario_id:usuario,titulo:titulo.trim(),descricao:descricao.trim()+(modalidade==="troca"?"\nAceita em troca: "+troca.trim():""),categoria,condicao,quantidade:qtd,unidade,modalidade,preco:modalidade==="venda"?Math.round(valor*100)/100:modalidade==="doacao"?0:null,cidade:"Coxim - MS",bairro,fotos:urls});
      if(error) throw error;
      salvo=true; router.replace("/painel");
    } catch (e) {
      if(!salvo && enviados.length) {const {error}=await supabase.storage.from("materiais-fotos").remove(enviados); if(error) console.error("Limpeza de fotos pendente",error.message);}
      setErro("Não foi possível publicar: "+(e && typeof e==="object" && "message" in e ? String(e.message):"Tente novamente."));
    } finally {trava.current=false;setOcupado(false);}
  }

  if(carregando || !usuario) return <main className="p-10"><p role="status">{erro || "Verificando sua sessão..."}</p><a href="/login" className="text-primary underline">Entrar</a></main>;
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
<div className={"hidden lg:flex items-center flex-1 max-w-md mx-space-sm"}><div className={"relative w-full flex items-center bg-surface-container-low rounded-lg px-space-sm py-1.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d]"}><span className={"material-symbols-outlined text-outline mr-space-xs text-[20px]"}>{"search"}</span>
<input className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} placeholder={"Buscar sobras, tijolos, telhas em Coxim..."} type={"text"} disabled /><button className={"flex items-center gap-1 bg-surface-container-high px-space-xs py-1 rounded text-primary hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0"} title={"Busca inteligente por imagem"} type={"button"} disabled><span className={"material-symbols-outlined text-[16px]"}>{"photo_camera"}</span>
<span className={"font-label-sm text-label-sm"}>{"IA"}</span>
</button>
</div>
</div>
<nav className={"hidden md:flex items-center gap-space-xs"} data-active-classes={"bg-primary-container text-on-primary font-semibold rounded-lg"}><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"inicio"} href={"/"}>{"Início"}</a>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"catalogo-de-materiais"} href={"/catalogo"}>{"Catálogo de Materiais"}</a>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"painel-de-impacto"} href={"/impacto"}>{"Painel de Impacto"}</a>
<a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"meus-anuncios"} href={"/painel"}>{"Meus Anúncios"}</a>
</nav>
<div className={"flex items-center gap-space-sm shrink-0"}><a className={"hidden sm:flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-2 rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.2)]"} data-path={"novo-anuncio"} href={"/anunciar"}><span className={"material-symbols-outlined text-[18px]"}>{"add_circle"}</span>
<span>{"Anunciar Materiais"}</span>
</a>
<button aria-label={"Favoritos"} className={"relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} type={"button"} disabled><span className={"material-symbols-outlined text-[22px]"}>{"favorite"}</span>

</button>
<button aria-label={"Notificações"} className={"relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} type={"button"} disabled><span className={"material-symbols-outlined text-[22px]"}>{"notifications"}</span>
<span className={"absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"}></span>
</button>
<a href="/painel" className="font-semibold text-primary">Minha conta</a>
</div>
</div>
</header>

<main className="pt-24 max-w-[1280px] mx-auto px-gutter-sm lg:px-gutter pb-space-xl">
  <div className="mb-space-lg"><span className="text-primary font-semibold">Coxim Sustentável · Bacia do Alto Taquari</span><h1 className="font-headline-lg text-headline-lg font-bold">Anunciar Sobra ou Material de Construção</h1><p className="text-on-surface-variant">Ajude a reduzir o desperdício em Coxim.</p></div>
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
  <form onSubmit={publicar} className="lg:col-span-8 flex flex-col gap-space-lg">
  <fieldset disabled={ocupado} className="min-w-0 flex flex-col gap-space-lg">
  <section className={card}><h2 className="font-title-md text-title-md font-bold text-primary">Identificação rápida com IA</h2>{avisoIA?<p role="status" className="bg-primary-fixed text-on-primary-fixed rounded-lg p-3">{avisoIA}</p>:<p>Use a inteligência artificial para sugerir título, categoria e descrição, ou preencha manualmente.</p>}<a href="/identificar" onClick={e=>{if(ocupado || ((titulo||descricao||categoria||fotos.length||quantidade||bairro||preco||troca)&&!window.confirm("Abrir a IA? Os dados não salvos deste formulário serão perdidos.")))e.preventDefault();}} className="text-primary underline font-semibold">Identificar material com IA</a></section>
  <section className={card}><h2 className="font-title-md text-title-md font-bold">1. Informações Básicas</h2>
  <label>Título do anúncio * <input className={campo} required maxLength={70} value={titulo} onChange={e=>setTitulo(e.target.value)} placeholder="Ex: Lote de tijolos cerâmicos" /></label><span className="text-xs text-outline">{titulo.length}/70</span>
  <label>Descrição * <textarea className={campo} required maxLength={2000} rows={4} value={descricao} onChange={e=>setDescricao(e.target.value)} placeholder="Descreva as medidas, características e estado. Não inclua telefone ou endereço particular." /></label>
  <p className="font-semibold">Categoria *</p><div className="grid grid-cols-2 sm:grid-cols-3 gap-space-xs">{categorias.map(([nome,icone])=><button key={nome} type="button" aria-pressed={categoria===nome} onClick={()=>setCategoria(nome)} className={`flex items-center gap-2 p-3 rounded-xl text-left ${categoria===nome?"bg-primary text-on-primary":"bg-surface-container-low"}`}><span className="material-symbols-outlined">{icone}</span>{nome}</button>)}</div>
  <label>Condição *<select className={campo} required value={condicao} onChange={e=>setCondicao(e.target.value)}><option value="">Selecione a condição</option>{["Novo / Lacrado na caixa","Usado em excelente estado","Demolição reaproveitável"].map(v=><option key={v}>{v}</option>)}</select></label>
  </section>
  <section className={card}><h2 className="font-title-md text-title-md font-bold">2. Galeria de Fotos da Sobra</h2><p>Envie de 1 a 6 fotos reais. JPG, PNG ou WEBP, até 5 MB cada. Evite pessoas, documentos e dados pessoais nas imagens.</p><input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={e=>{adicionar(e.target.files);e.target.value="";}} aria-label="Adicionar fotografias" className={campo}/><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{fotos.map((arquivo,i)=><div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-surface-container"><PreviaFoto arquivo={arquivo} alt={`Foto ${i+1}`}/><button type="button" onClick={()=>setFotos(old=>old.filter((_,j)=>i!==j))} className="absolute top-2 right-2 bg-white rounded-full p-1 text-black" aria-label={`Remover foto ${i+1}`}><span className="material-symbols-outlined">close</span></button>{i===0&&<span className="absolute bottom-2 left-2 bg-primary text-on-primary px-2 rounded">Capa</span>}</div>)}</div></section>
  <section className={card}><h2 className="font-title-md text-title-md font-bold">3. Quantidade e Modalidade</h2><div className="grid sm:grid-cols-2 gap-4"><label>Quantidade *<input className={campo} type="number" min="0.001" step="any" required value={quantidade} onChange={e=>setQuantidade(e.target.value)}/></label><label>Unidade *<select className={campo} value={unidade} onChange={e=>setUnidade(e.target.value)}>{["unidade","m²","m³","metro","kg","tonelada","saco","lote"].map(v=><option key={v}>{v}</option>)}</select></label></div>
  <div className="grid sm:grid-cols-3 gap-3">{[["doacao","Doação Solidária","volunteer_activism"],["venda","Venda / Desapego","payments"],["troca","Permuta / Troca","swap_horiz"]].map(([v,n,i])=><button key={v} type="button" aria-pressed={modalidade===v} onClick={()=>setModalidade(v)} className={`p-4 rounded-xl ${modalidade===v?"bg-primary text-on-primary":"bg-surface-container-low"}`}><span className="material-symbols-outlined block">{i}</span>{n}</button>)}</div>
  {modalidade==="venda"&&<label>Preço total do lote (R$) *<input className={campo} required inputMode="decimal" placeholder="0,00" value={preco} onChange={e=>setPreco(e.target.value)}/></label>}
  {modalidade==="troca"&&<label>O que aceita em troca? *<input className={campo} required maxLength={300} value={troca} onChange={e=>setTroca(e.target.value)}/></label>}
  </section>
  <section className={card}><h2 className="font-title-md text-title-md font-bold">4. Localização e Retirada em Coxim - MS</h2><label>Bairro *<select className={campo} required value={bairro} onChange={e=>setBairro(e.target.value)}><option value="">Selecione</option>{["Centro","Flávio Garcia","Senhor Divino","Silviolândia","Manoel Mendes","Vila Bela","Piracema","Santa Maria","Outro / Zona Rural"].map(v=><option key={v}>{v}</option>)}</select></label><p className="text-sm text-on-surface-variant">O contato poderá ser feito pelo WhatsApp do seu perfil. Não informe endereço completo no anúncio.</p></section>
  <section className={card}><label className="flex items-start gap-3"><input type="checkbox" required checked={aceite} onChange={e=>setAceite(e.target.checked)} className="mt-1 accent-green-700"/><span>Declaro que tenho autorização para disponibilizar estes materiais e que não estou oferecendo resíduos perigosos ou contaminados.</span></label>{erro&&<p role="alert" className="text-red-700 bg-red-50 rounded-lg p-3">{erro}</p>}<button type="submit" disabled={ocupado} className="bg-primary-container text-on-primary rounded-lg py-3 px-6 font-bold disabled:opacity-60">{ocupado?"Publicando...":"Publicar Anúncio Gratuitamente"}</button></section>
  </fieldset></form>
  <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-space-md"><h2 className="font-title-md text-title-md font-bold">Pré-visualização em Tempo Real</h2><div className="bg-surface-container-lowest rounded-2xl shadow-md overflow-hidden"><div className="h-56 bg-surface-container flex items-center justify-center">{fotos[0]?<PreviaFoto arquivo={fotos[0]} alt="Capa do anúncio"/>:<span className="material-symbols-outlined text-5xl text-outline">add_photo_alternate</span>}</div><div className="p-space-md flex flex-col gap-3"><span className="text-primary font-semibold">{categoria||"Categoria"} · {modalidade==="doacao"?"Doação":modalidade==="troca"?"Troca":"Venda"}</span><h3 className="font-headline-sm text-headline-sm font-bold break-words">{titulo||"Título do anúncio"}</h3><p className="break-words">{descricao||"Descrição do material"}</p><p>{condicao}</p><p>{quantidade||"—"} {unidade} · {bairro||"Bairro"}, Coxim</p><strong className="text-secondary text-xl">{modalidade==="doacao"?"Grátis":modalidade==="troca"?"Troca":preco&&Number.isFinite(Number(preco.replace(",",".")))?moeda(Number(preco.replace(",","."))):"A definir"}</strong></div></div><p className="bg-surface-container-low rounded-xl p-4 text-sm">A prévia não certifica a segurança do material. Combine a retirada e avalie as condições antes de reutilizar.</p></aside>
  </div>
</main>
<footer className={"w-full bg-surface-container-low mt-space-xl"}><div className={"max-w-[1280px] mx-auto px-gutter py-space-xl"}><div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-lg"}><div className={"lg:col-span-2 flex flex-col gap-space-sm"}><div className={"flex items-center gap-space-sm"}><div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white"}><span className={"material-symbols-outlined text-[28px]"}>{"recycling"}</span>
</div>
<span className={"font-headline-sm text-headline-sm text-primary font-bold"}>{"Obra Circular"}</span>
</div>
<p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>{"Pioneirismo em economia circular para a construção civil de Coxim e Bacia do Alto Taquari. Transformando sobras construtivas em novas oportunidades econômicas e preservando os recursos naturais pantaneiros."}</p>
<div className={"flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-lg w-fit mt-space-xs"}><span className={"material-symbols-outlined text-primary text-[18px]"}>{"verified_user"}</span>
<span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>{"Projeto de economia circular local"}</span>
</div>
</div>
<div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Categorias em Destaque"}</span>
<ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Tijolos & Alvenaria"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Telhas & Coberturas"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Madeiras de Reuso"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Pisos & Revestimentos"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Portas & Esquadrias"}</a>
</li>
</ul>
</div>
<div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Plataforma"}</span>
<ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><a className={"hover:text-primary transition-colors"} href={"/catalogo"}>{"Catálogo de Materiais"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Painel de Descarbonização"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Regulamentação de Descarte"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Termos de Doação e Venda"}</a>
</li>
<li><a className={"hover:text-primary transition-colors"} href={"#"}>{"Guia do Construtor Consciente"}</a>
</li>
</ul>
</div>
<div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Central de Apoio"}</span>
<p className={"font-body-md text-body-md text-on-surface-variant"}>{"Dúvidas sobre coleta, triagem ou anúncio de lotes em Coxim, MS:"}</p>
<span className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-sm py-2 rounded-lg font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.04)]"}>{"Contato oficial ainda não configurado"}</span>
<span className={"font-label-sm text-label-sm text-outline"}>{"Canal ainda não disponível"}</span>
</div>
</div>
<div className={"pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm"}><p>{"© 2026 Obra Circular · Coxim / Mato Grosso do Sul. Todos os direitos reservados."}</p>
<div className={"flex items-center gap-space-md"}><a className={"hover:text-primary transition-colors"} href={"#"}>{"Privacidade"}</a>
<a className={"hover:text-primary transition-colors"} href={"#"}>{"Termos de Uso"}</a>
<a className={"hover:text-primary transition-colors"} href={"#"}>{"Segurança Ambiental"}</a>
</div>
</div>
</div>
</footer>
</div>;
}
