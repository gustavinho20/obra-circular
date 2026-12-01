"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Perfil = { nome: string; whatsapp: string | null; tipo_perfil: string; cidade: string; criado_em: string };
type Material = { id: string; titulo: string; descricao: string; quantidade: number; unidade: string; modalidade: string; preco: number | null; status: string; moderacao: "visivel" | "oculto"; fotos: string[] };
type Favorito = { id: string; material_id: string; materiais: Material | null };
const tipos: Record<string, string> = { cidadao: "Cidadão", profissional: "Profissional", empresa: "Empresa" };
const statusTexto: Record<string, string> = { disponivel: "Disponível", reservado: "Reservado", concluido: "Concluído" };

export default function Page() {
  const router = useRouter();
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [materiais, setMateriais] = useState<Material[]>([]);
  const [favoritos, setFavoritos] = useState<Favorito[]>([]);
  const [removendo, setRemovendo] = useState<string | null>(null);
  const [erroFavoritos, setErroFavoritos] = useState("");
  const [gerenciando, setGerenciando] = useState<string | null>(null);
  const [mensagemGerenciamento, setMensagemGerenciamento] = useState("");
  const travaGerenciamento = useRef(false);
  const [materialConclusao, setMaterialConclusao] = useState<Material | null>(null);
  const [pesoConclusao, setPesoConclusao] = useState("");
  const [aceiteConclusao, setAceiteConclusao] = useState(false);
  const [erroConclusao, setErroConclusao] = useState("");
  const [peso, setPeso] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [saindo, setSaindo] = useState(false);
  const [erro, setErro] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [aba, setAba] = useState("anuncios");

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      try {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (!ativo) return;
        if (error || !user) { router.replace("/login"); return; }
        const [p, m, f, r] = await Promise.all([
          supabase.from("perfis").select("nome,whatsapp,tipo_perfil,cidade,criado_em").eq("id", user.id).single(),
          supabase.from("materiais").select("id,titulo,descricao,quantidade,unidade,modalidade,preco,status,moderacao,fotos").eq("usuario_id", user.id).order("criado_em", { ascending: false }),
          supabase.from("favoritos").select("id,material_id,materiais(id,titulo,descricao,quantidade,unidade,modalidade,preco,status,moderacao,fotos)").eq("usuario_id", user.id).order("criado_em", { ascending: false }),
          supabase.from("reutilizacoes").select("peso_estimado_kg").eq("usuario_id", user.id),
        ]);
        if (!ativo) return;
        const falha = p.error || m.error || f.error || r.error;
        if (falha || !p.data) { setErro("Não foi possível carregar os dados da conta. Atualize a página e tente novamente."); return; }
        setPerfil(p.data);
        setMateriais(m.data ?? []);
        setFavoritos((f.data ?? []) as unknown as Favorito[]);
        setPeso((r.data ?? []).reduce((total, item) => total + Number(item.peso_estimado_kg ?? 0), 0));
      } catch {
        if (ativo) setErro("Falha na comunicação com o Supabase.");
      } finally {
        if (ativo) setCarregando(false);
      }
    }
    void carregar();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") { setPerfil(null); setMateriais([]); setFavoritos([]); router.replace("/login"); }
    });
    return () => { ativo = false; subscription.unsubscribe(); };
  }, [router]);

  async function removerFavorito(id: string) {
    if (removendo) return;
    setRemovendo(id);
    setErroFavoritos("");
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) { router.replace("/login"); return; }
      const { data, error } = await supabase.from("favoritos").delete().eq("id", id).eq("usuario_id", user.id).select("id");
      if (error) throw error;
      if (!data?.length) { setErroFavoritos("O favorito não foi encontrado. Atualize a página."); return; }
      setFavoritos(atuais => atuais.filter(f => f.id !== id));
    } catch { setErroFavoritos("Não foi possível remover o favorito. Tente novamente."); }
    finally { setRemovendo(null); }
  }

  async function gerenciar(m: Material, acao: "reservar" | "reativar" | "excluir") {
    if (travaGerenciamento.current || saindo || m.status === "concluido") return;
    if (m.moderacao !== "visivel") { setErro("Anúncio ocultado pela administração. Aguarde a revisão."); return; }
    if (acao === "reservar" && m.status !== "disponivel") return;
    if (acao === "reativar" && m.status !== "reservado") return;
    if (acao === "excluir" && !window.confirm(`Excluir definitivamente o anúncio "${m.titulo}"? Os favoritos e denúncias vinculados poderão ser removidos. Esta ação não pode ser desfeita.`)) return;
    travaGerenciamento.current = true;
    setGerenciando(m.id);
    setErro("");
    setMensagemGerenciamento("");
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) { router.replace("/login"); return; }
      if (acao === "excluir") {
        const { data, error } = await supabase.from("materiais").delete().eq("id", m.id).eq("usuario_id", user.id).eq("status", m.status).eq("moderacao", "visivel").select("id");
        if (error) throw error;
        if (!data?.length) throw new Error("Anúncio alterado ou indisponível. Atualize a página.");
        setMateriais(atuais => atuais.filter(item => item.id !== m.id));
        setFavoritos(atuais => atuais.filter(f => f.material_id !== m.id));
        setMensagemGerenciamento("Anúncio excluído com sucesso.");
      } else {
        const status = acao === "reservar" ? "reservado" : "disponivel";
        const { data, error } = await supabase.from("materiais").update({ status }).eq("id", m.id).eq("usuario_id", user.id).eq("status", m.status).eq("moderacao", "visivel").select("id,status");
        if (error) throw error;
        if (!data?.length) throw new Error("Anúncio alterado ou indisponível. Atualize a página.");
        setMateriais(atuais => atuais.map(item => item.id === m.id ? { ...item, status } : item));
        setFavoritos(atuais => atuais.map(f => f.material_id === m.id && f.materiais ? { ...f, materiais: { ...f.materiais, status } } : f));
        setMensagemGerenciamento(acao === "reservar" ? "Material reservado com sucesso." : "Anúncio reativado com sucesso.");
      }
    } catch (e) {
      setErro("Não foi possível realizar a operação. " + (e && typeof e === "object" && "message" in e ? String(e.message) : "Tente novamente."));
    } finally {
      travaGerenciamento.current = false;
      setGerenciando(null);
    }
  }

  function abrirConclusao(m: Material) {
    if (travaGerenciamento.current || saindo || removendo || m.moderacao !== "visivel" || !["disponivel", "reservado"].includes(m.status)) return;
    setPesoConclusao("");
    setAceiteConclusao(false);
    setErroConclusao("");
    setMensagemGerenciamento("");
    setMaterialConclusao(m);
  }

  async function concluirNegociacao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const m = materialConclusao;
    if (!m || travaGerenciamento.current || saindo || removendo || m.moderacao !== "visivel") return;
    setErroConclusao("");
    const texto = pesoConclusao.trim().replace(",", ".");
    const valor = texto === "" ? null : Number(texto);
    if (!aceiteConclusao) { setErroConclusao("Confirme que o material foi entregue para reaproveitamento."); return; }
    if (valor !== null && (!/^\d+(\.\d{1,2})?$/.test(texto) || !Number.isFinite(valor) || valor < 0 || valor > 9999999999.99)) {
      setErroConclusao("Informe um peso válido, não negativo, com até duas casas decimais, ou deixe em branco."); return;
    }
    travaGerenciamento.current = true;
    setGerenciando(m.id);
    setErro("");
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) { router.replace("/login"); return; }
      const { data, error } = await supabase.rpc("confirmar_reutilizacao", {
        p_material_id: m.id,
        p_peso_estimado_kg: valor,
      });
      if (error) throw error;
      if (!data) throw new Error("A confirmação não retornou um registro. Atualize a página para verificar.");
      setMateriais(atuais => atuais.map(item => item.id === m.id ? { ...item, status: "concluido" } : item));
      setFavoritos(atuais => atuais.map(f => f.material_id === m.id && f.materiais ? { ...f, materiais: { ...f.materiais, status: "concluido" } } : f));
      setPeso(ant => Math.round((ant + (valor ?? 0)) * 100) / 100);
      setMaterialConclusao(null);
      setMensagemGerenciamento("Reutilização confirmada! O anúncio foi concluído e o registro ambiental foi salvo.");
    } catch (e) {
      setErroConclusao("Não foi possível confirmar a reutilização. " + (e && typeof e === "object" && "message" in e ? String(e.message) : "Tente novamente.") + " Se a conexão falhou, atualize o painel antes de tentar novamente.");
    } finally {
      travaGerenciamento.current = false;
      setGerenciando(null);
    }
  }

  async function sair() {
    setSaindo(true);
    setErro("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) { setErro("Não foi possível sair. Tente novamente."); return; }
      setPerfil(null);
      setMateriais([]);
      setFavoritos([]);
      router.replace("/login");
    } catch { setErro("Não foi possível sair. Tente novamente."); }
    finally { setSaindo(false); }
  }

  if (carregando) return <main className="p-10 text-center" role="status">Carregando sua conta...</main>;
  if (!perfil) return <main className="p-10 text-center"><p role="status">{erro || "Redirecionando para o login..."}</p><a href="/login" className="text-primary underline">Ir para o login</a></main>;
  const ativos = materiais.filter(m => m.status === "disponivel" && m.moderacao === "visivel").length;
  const concluidos = materiais.filter(m => m.status === "concluido").length;
  const visiveis = materiais.filter(m => filtro === "todos" || (filtro === "oculto" ? m.moderacao === "oculto" : m.moderacao === "visivel" && m.status === filtro));
  return <div className="bg-surface font-body-md text-on-surface antialiased">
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
<button onClick={sair} disabled={saindo || gerenciando !== null} className="px-3 py-2 rounded-lg bg-surface-container text-primary font-semibold">{saindo ? "Saindo..." : "Sair da conta"}</button>
</div></div></header>

<main className="w-full pt-20 bg-surface min-h-screen">
<div className="max-w-[1280px] mx-auto px-gutter py-space-xl flex flex-col gap-space-xl">
{mensagemGerenciamento && <p role="status" className="p-3 rounded-lg bg-green-50 text-green-800">{mensagemGerenciamento}</p>}
{erro && <p role="alert" className="p-3 rounded-lg bg-red-50 text-red-800">{erro}</p>}
<section className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm overflow-hidden">
<div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
<div className="flex items-center gap-space-md">
<div className="w-20 h-20 shrink-0 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center text-3xl font-bold">{perfil.nome.trim().charAt(0).toUpperCase()}</div>
<div className="min-w-0"><h1 className="font-headline-lg text-headline-lg text-on-surface break-words">{perfil.nome}</h1>
<span className="inline-block bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-sm">{tipos[perfil.tipo_perfil] ?? perfil.tipo_perfil}</span>
<p className="mt-2 text-on-surface-variant">{perfil.cidade} · Membro desde {new Date(perfil.criado_em).toLocaleDateString("pt-BR", {month:"long",year:"numeric"})}</p>
<p className="mt-1 text-primary">{peso.toLocaleString("pt-BR")} kg de materiais reaproveitados (peso estimado declarado)</p></div></div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
{[["Anúncios ativos",ativos,"inventory_2"],["Concluídos",concluidos,"task_alt"],["Favoritos",favoritos.length,"favorite"]].map(([nome,valor,icone]) => <div key={nome} className="bg-surface-container-low rounded-xl p-space-md min-w-[100px]"><p className="text-label-sm uppercase text-on-surface-variant">{nome}</p><div className="flex items-center justify-between gap-2 mt-2"><strong className="text-headline-lg text-primary">{valor}</strong><span className="material-symbols-outlined text-primary">{icone}</span></div></div>)}
</div></div>
<div className="mt-space-lg flex flex-wrap gap-space-xs bg-surface-container-low p-1.5 rounded-xl w-fit">
{[["anuncios","Meus Anúncios"],["favoritos","Materiais Favoritos"],["configuracoes","Configurações do Perfil"]].map(([id,label]) => <button key={id} type="button" onClick={()=>setAba(id)} aria-pressed={aba===id} className={`px-space-md py-2 rounded-lg font-label-lg ${aba===id ? "bg-primary-container text-on-primary" : "text-on-surface-variant"}`}>{label}</button>)}
</div></section>
{aba === "anuncios" && <section className="flex flex-col gap-space-md"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-headline-md text-headline-md">Meus Anúncios em Coxim</h2><div className="flex flex-wrap gap-2"><select aria-label="Filtrar status" value={filtro} onChange={e=>setFiltro(e.target.value)} className="bg-surface-container-lowest px-3 py-2 rounded-lg"><option value="todos">Todos os status</option><option value="disponivel">Disponíveis</option><option value="reservado">Reservados</option><option value="concluido">Concluídos</option><option value="oculto">Ocultados pela administração</option></select><a href="/anunciar" className="bg-primary-container text-on-primary px-4 py-2 rounded-lg">+ Novo Anúncio</a></div></div>
{visiveis.length === 0 ? <div className="bg-surface-container-lowest rounded-xl p-10 text-center shadow-sm"><span className="material-symbols-outlined text-primary text-4xl">inventory_2</span><h3 className="font-semibold mt-3">{materiais.length ? "Nenhum anúncio neste filtro" : "Você ainda não possui anúncios"}</h3><p className="mt-2 text-on-surface-variant">{materiais.length ? "Selecione outro status." : "Seus materiais publicados aparecerão aqui."}</p></div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">{visiveis.map(m => <article key={m.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">{m.fotos?.[0] ? <img src={m.fotos[0]} alt={m.titulo} className="w-full h-48 object-cover" /> : <div className="h-48 flex items-center justify-center bg-surface-container-low"><span className="material-symbols-outlined text-primary text-4xl">image</span></div>}<div className="p-space-md flex flex-col gap-2"><span className="text-sm text-primary">{statusTexto[m.status] ?? m.status}</span><h3 className="font-title-md text-title-md">{m.titulo}</h3><p className="line-clamp-2">{m.descricao}</p><p>{m.quantidade} {m.unidade}</p><strong className="text-primary">{m.modalidade === "doacao" ? "Doação" : m.modalidade === "troca" ? "Troca" : Number(m.preco).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</strong>{m.status === "disponivel" && m.moderacao === "visivel" && <a href={`/material/${m.id}`} className="text-primary underline">Ver detalhes</a>}
{m.moderacao === "oculto" ? <div role="note" className="bg-amber-50 text-amber-900 rounded-lg p-3 text-sm"><strong>Ocultado pela administração</strong><p>O anúncio não está disponível no catálogo. Aguarde a revisão administrativa. As ações de gerenciamento estão temporariamente indisponíveis.</p></div> : m.status !== "concluido" ? <div className="grid grid-cols-2 gap-2 mt-2">
<a href={`/editar/${encodeURIComponent(m.id)}`} onClick={e=>{if(gerenciando || saindo)e.preventDefault();}} aria-disabled={gerenciando !== null || saindo} className="flex items-center justify-center gap-1 rounded-lg bg-surface-container text-primary py-2 font-semibold"><span className="material-symbols-outlined text-[18px]">edit</span>Editar</a>
<button type="button" disabled={gerenciando !== null || saindo || removendo !== null} onClick={()=>void gerenciar(m,m.status === "disponivel" ? "reservar" : "reativar")} className="flex items-center justify-center gap-1 rounded-lg bg-amber-50 text-amber-800 py-2 font-semibold disabled:opacity-50"><span className="material-symbols-outlined text-[18px]">{m.status === "disponivel" ? "pause_circle" : "play_circle"}</span>{m.status === "disponivel" ? "Reservar" : "Reativar"}</button>
<button type="button" disabled={gerenciando !== null || saindo || removendo !== null} onClick={()=>void gerenciar(m,"excluir")} className="col-span-2 flex items-center justify-center gap-1 rounded-lg bg-red-50 text-red-700 py-2 font-semibold disabled:opacity-50"><span className="material-symbols-outlined text-[18px]">delete</span>Excluir anúncio</button>
<button type="button" disabled={gerenciando !== null || saindo || removendo !== null} onClick={()=>abrirConclusao(m)} className="col-span-2 flex items-center justify-center gap-1 rounded-lg bg-primary text-on-primary py-2 font-semibold disabled:opacity-50"><span className="material-symbols-outlined text-[18px]">task_alt</span>Concluir negociação</button>
{gerenciando === m.id && <p role="status" className="col-span-2 text-sm">Processando...</p>}
</div> : <p className="text-xs text-on-surface-variant">Anúncio concluído — histórico preservado.</p>}</div></article>)}</div>}
</section>}
{aba === "favoritos" && <section className="flex flex-col gap-space-md">
   <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-headline-md text-headline-md">Materiais Favoritos ({favoritos.length})</h2><a href="/catalogo" className="bg-primary-container text-on-primary px-4 py-2 rounded-lg">Explorar catálogo</a></div>
   {erroFavoritos && <p role="alert" className="p-3 rounded-lg bg-red-50 text-red-800">{erroFavoritos}</p>}
   {favoritos.length === 0 ? <div className="bg-surface-container-lowest rounded-xl p-10 text-center shadow-sm"><span className="material-symbols-outlined text-primary text-4xl">favorite</span><h3 className="font-semibold mt-3">Você ainda não possui favoritos</h3><p className="mt-2 text-on-surface-variant">Salve materiais no catálogo para encontrá-los aqui.</p></div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
   {favoritos.map(f => {
     const m = f.materiais;
     const disponivel = m?.status === "disponivel" && m.moderacao === "visivel";
     return <article key={f.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col">
       <div className="relative h-48 bg-surface-container-low">{disponivel && m?.fotos?.[0] ? <img src={m.fotos[0]} alt={m.titulo} className="w-full h-full object-cover" loading="lazy"/> : <div className="h-full flex items-center justify-center"><span className="material-symbols-outlined text-primary text-4xl">inventory_2</span></div>}
       <button type="button" disabled={removendo !== null || saindo || gerenciando !== null} onClick={()=>void removerFavorito(f.id)} aria-label="Remover dos favoritos" title="Remover dos favoritos" className="absolute top-3 right-3 bg-white text-red-600 rounded-full w-10 h-10 flex items-center justify-center shadow disabled:opacity-50"><span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>favorite</span></button></div>
       <div className="p-space-md flex flex-col gap-2 flex-1">
       {disponivel && m ? <><span className="text-sm text-primary">Disponível</span><h3 className="font-title-md text-title-md">{m.titulo}</h3><p className="line-clamp-2">{m.descricao}</p><p>{m.quantidade} {m.unidade}</p><strong className="text-primary">{m.modalidade === "doacao" ? "Gratuito" : m.modalidade === "troca" ? "A combinar" : m.preco === null ? "Valor não informado" : Number(m.preco).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</strong><a href={`/material/${m.id}`} className="text-primary underline">Ver detalhes</a></> : <><h3 className="font-semibold">Material indisponível</h3><p className="text-sm text-on-surface-variant">Este anúncio não está disponível para negociação no momento.</p></>}
       <button type="button" disabled={removendo !== null || saindo || gerenciando !== null} onClick={()=>void removerFavorito(f.id)} className="mt-auto py-2 rounded-lg bg-surface-container text-on-surface font-semibold disabled:opacity-50">{removendo === f.id ? "Removendo..." : "Remover dos favoritos"}</button></div>
     </article>;
   })}</div>}
 </section>}
{aba === "configuracoes" && <section className="bg-surface-container-lowest rounded-xl p-space-lg"><h2 className="font-headline-md text-headline-md">Configurações do Perfil</h2><dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">{[["Nome",perfil.nome],["WhatsApp",perfil.whatsapp || "Não informado"],["Perfil",tipos[perfil.tipo_perfil] ?? perfil.tipo_perfil],["Cidade",perfil.cidade]].map(([label,valor])=><div key={label}><dt className="text-sm text-on-surface-variant">{label}</dt><dd className="font-semibold break-words">{valor}</dd></div>)}</dl><p className="mt-4 text-sm text-on-surface-variant">A edição do perfil e a alteração de senha serão implementadas posteriormente.</p></section>}
</div></main>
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
<span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>{"Proposta de economia circular local"}</span>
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
{materialConclusao && <div className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
  <section role="dialog" aria-modal="true" aria-labelledby="titulo-conclusao" className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-xl p-6">
    <h2 id="titulo-conclusao" className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2"><span className="material-symbols-outlined">recycling</span>Confirmar reutilização</h2>
    <p className="font-semibold mt-3 break-words">{materialConclusao.titulo}</p>
    <form onSubmit={concluirNegociacao} className="flex flex-col gap-4 mt-4">
      <fieldset disabled={gerenciando !== null} className="flex flex-col gap-4 min-w-0">
        <label className="flex flex-col gap-2 font-semibold">Peso estimado do material (kg) — opcional
          <input autoFocus type="text" inputMode="decimal" maxLength={14} placeholder="Ex.: 200,50" value={pesoConclusao} onChange={e=>setPesoConclusao(e.target.value)} className="w-full bg-surface-container-low rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary" />
        </label>
        <p className="text-sm text-on-surface-variant">Informe somente se souber estimar o peso. Deixe em branco se não souber.</p>
        <label className="flex items-start gap-3"><input type="checkbox" required checked={aceiteConclusao} onChange={e=>setAceiteConclusao(e.target.checked)} className="mt-1 accent-green-700"/><span>Confirmo que o material foi entregue para reaproveitamento.</span></label>
        <p className="rounded-lg bg-amber-50 text-amber-900 p-3 text-sm">Esta ação é definitiva. O anúncio sairá do catálogo e não poderá ser editado, reativado ou excluído pela interface.</p>
      </fieldset>
      {erroConclusao && <p role="alert" className="bg-red-50 text-red-800 p-3 rounded-lg text-sm">{erroConclusao}</p>}
      <div className="flex flex-wrap gap-2 justify-end">
        <button type="button" disabled={gerenciando !== null} onClick={()=>setMaterialConclusao(null)} className="bg-surface-container px-4 py-3 rounded-lg font-semibold disabled:opacity-50">Cancelar</button>
        <button type="submit" disabled={!aceiteConclusao || gerenciando !== null} className="bg-primary text-on-primary px-4 py-3 rounded-lg font-bold disabled:opacity-50">{gerenciando !== null ? "Confirmando..." : "Confirmar reutilização"}</button>
      </div>
    </form>
  </section>
</div>}
</div>;
}
