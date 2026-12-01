"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Categoria = { categoria: string; quantidade: number; peso_kg: number };
type Mes = { mes: string; quantidade: number; peso_kg: number };
type Indicadores = {
  materiais_disponiveis: number;
  reutilizacoes_confirmadas: number;
  peso_reaproveitado_kg: number;
  reutilizacoes_com_peso: number;
  usuarios_cadastrados: number;
  categorias: Categoria[];
  evolucao_mensal: Mes[];
};
const numero = (n: number) => n.toLocaleString("pt-BR", {maximumFractionDigits: 2});
const valido = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0;
const registro = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object";
function validar(v: unknown): v is Indicadores {
  if (!registro(v)) return false;
  return [v.materiais_disponiveis,v.reutilizacoes_confirmadas,v.peso_reaproveitado_kg,v.reutilizacoes_com_peso,v.usuarios_cadastrados].every(valido)
    && Array.isArray(v.categorias) && v.categorias.every(c => registro(c) && typeof c.categoria === "string" && valido(c.quantidade) && valido(c.peso_kg))
    && Array.isArray(v.evolucao_mensal) && v.evolucao_mensal.every(m => registro(m) && typeof m.mes === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(m.mes) && valido(m.quantidade) && valido(m.peso_kg));
}
function Icon({nome}: {nome: string}) {return <span aria-hidden="true" className="material-symbols-outlined">{nome}</span>;}
const card = "bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md";
function mesLabel(mes: string) {const [ano,m] = mes.split("-");return new Intl.DateTimeFormat("pt-BR",{month:"short",year:"2-digit",timeZone:"UTC"}).format(new Date(Date.UTC(Number(ano),Number(m)-1,1)));}
export default function Page() {
  const [dados,setDados] = useState<Indicadores|null>(null);
  const [carregando,setCarregando] = useState(true);
  const [erro,setErro] = useState("");
  const [atualizado,setAtualizado] = useState("");
  const [metrica,setMetrica] = useState<"quantidade"|"peso_kg">("quantidade");
  const [tentativa,setTentativa] = useState(0);
  function carregar() {
    setCarregando(true);setErro("");
    setTentativa(t=>t+1);
  }
  useEffect(()=>{
    let ativo = true;
    async function consultar() {
      try {
        const {data,error} = await supabase.rpc("obter_indicadores_impacto");
        if(!ativo) return;
        if(error || !validar(data)) throw new Error("Falha na consulta");
        setDados(data);setAtualizado(new Date().toLocaleString("pt-BR",{timeZone:"America/Campo_Grande"}));
      } catch {
        if(ativo) setErro("Não foi possível carregar os indicadores. Tente novamente.");
      } finally {
        if(ativo) setCarregando(false);
      }
    }
    void consultar();
    return ()=>{ativo=false;};
  },[tentativa]);
  const maximo = Math.max(1,...(dados?.evolucao_mensal.map(m=>m[metrica])??[]));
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
<a href="/painel" className="text-primary font-semibold">Minha conta</a>
</div></div></header>
<main className="pt-20 min-h-screen">
<section className="bg-surface-container-low py-space-xl"><div className="max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-md">
<p className="text-primary font-semibold uppercase tracking-wider">Monitoramento Ambiental · Economia Circular</p>
<h1 className="font-headline-lg text-headline-lg">Impacto da Economia Circular em Coxim</h1>
<p className="text-on-surface-variant max-w-2xl">Acompanhe os registros de reaproveitamento de materiais de construção na Obra Circular.</p>
<div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-on-surface-variant" role="status">{carregando?"Consultando o Supabase...":atualizado?`Última consulta: ${atualizado} (Coxim)`:"Aguardando dados"}</p><button type="button" disabled={carregando} onClick={()=>void carregar()} className="bg-primary text-on-primary rounded-lg px-4 py-2 flex items-center gap-2 disabled:opacity-50"><Icon nome="refresh"/>Atualizar indicadores</button></div>
{erro&&<p role="alert" className="bg-red-50 text-red-800 p-3 rounded-lg">{erro}{dados?" Exibindo a última consulta bem-sucedida.":""}</p>}
</div></section>
<section className="max-w-[1280px] mx-auto px-gutter py-space-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
{[
 {titulo:"Anúncios disponíveis",icone:"inventory_2",valor:dados?numero(dados.materiais_disponiveis):"—",nota:"Lotes disponíveis no catálogo"},
 {titulo:"Reutilizações confirmadas",icone:"handshake",valor:dados?numero(dados.reutilizacoes_confirmadas):"—",nota:"Confirmações dos anunciantes"},
 {titulo:"Peso estimado reaproveitado",icone:"scale",valor:dados?(dados.reutilizacoes_com_peso?`${numero(dados.peso_reaproveitado_kg)} kg`:"Não informado"):"—",nota:dados?`${numero(dados.reutilizacoes_com_peso)} de ${numero(dados.reutilizacoes_confirmadas)} registros com peso`:"Peso declarado, não medido pela plataforma"},
 {titulo:"Comunidade circular",icone:"groups",valor:dados?numero(dados.usuarios_cadastrados):"—",nota:"Perfis cadastrados"}
].map((k,i)=><article key={k.titulo} className={`${card} ${i===1?"!bg-primary !text-on-primary":""}`}><div className="flex justify-between items-center gap-2"><h2 className="font-semibold">{k.titulo}</h2><Icon nome={k.icone}/></div><strong className="text-3xl break-words">{k.valor}</strong><p className="text-sm">{k.nota}</p></article>)}
</section>
<section className="max-w-[1280px] mx-auto px-gutter py-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
<article className={`${card} lg:col-span-5`}><p className="text-primary text-sm uppercase font-semibold">Distribuição por tipologia</p><h2 className="font-headline-sm text-headline-sm">Reutilizações por categoria</h2>
{!dados?<p>Dados ainda indisponíveis.</p>:!dados.categorias.length?<p>Nenhuma reutilização registrada até o momento.</p>:dados.categorias.map(c=>{const percentual=dados.reutilizacoes_confirmadas?100*c.quantidade/dados.reutilizacoes_confirmadas:0;return <div key={c.categoria} className="flex flex-col gap-2"><div className="flex justify-between gap-2"><span>{c.categoria}</span><strong>{numero(c.quantidade)} ({numero(percentual)}%)</strong></div><div className="h-3 rounded-full bg-surface-container-low overflow-hidden"><div className="h-full bg-primary rounded-full" style={{width:`${Math.min(100,percentual)}%`}}/></div></div>;})}
<p className="text-sm text-on-surface-variant">Distribuição pelo número de lotes com reutilização registrada, não pelo número de peças.</p></article>
<article className={`${card} lg:col-span-7`}><p className="text-primary text-sm uppercase font-semibold">Série histórica · últimos 6 meses</p><h2 className="font-headline-sm text-headline-sm">Evolução mensal</h2><div className="flex flex-wrap gap-2">{([ ["quantidade","Reutilizações"],["peso_kg","Peso estimado (kg)"]] as const).map(([v,l])=><button key={v} type="button" aria-pressed={metrica===v} onClick={()=>setMetrica(v)} className={`px-3 py-2 rounded-lg ${metrica===v?"bg-primary text-on-primary":"bg-surface-container-low"}`}>{l}</button>)}</div>
{dados?<><div className="grid grid-cols-6 gap-2 items-end" aria-label="Gráfico mensal">{dados.evolucao_mensal.map(m=><div key={m.mes} className="min-w-0 flex flex-col items-center gap-2"><div className="h-40 w-full flex items-end justify-center bg-surface-container-low rounded-t-lg overflow-hidden"><div className="bg-primary w-3/5 rounded-t-md" style={{height:`${100*m[metrica]/maximo}%`}} title={`${mesLabel(m.mes)}: ${numero(m[metrica])}`}/></div><span className="text-xs text-center break-all">{numero(m[metrica])}</span><span className="text-xs text-center">{mesLabel(m.mes)}</span></div>)}</div><p className="text-sm text-on-surface-variant">{metrica==="peso_kg"?"Soma dos pesos informados; zero pode indicar ausência de informação de peso.":"Quantidade de confirmações registradas em cada mês."} O mês atual está em andamento.</p></>:<p>Dados ainda indisponíveis.</p>}</article>
</section>
<section className="bg-surface-container-low py-space-xl"><div className="max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-lg"><h2 className="font-headline-md text-headline-md">Compromisso com os Objetivos de Desenvolvimento Sustentável</h2><p>Objetivos aos quais a proposta da Obra Circular busca contribuir.</p><div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">{[["11","Cidades e Comunidades Sustentáveis","Incentivar alternativas ao descarte de sobras de construção."],["12","Consumo e Produção Responsáveis","Estimular o reaproveitamento e prolongar a vida útil dos materiais."],["13","Ação Contra a Mudança Global do Clima","Promover práticas circulares com potencial de reduzir impactos ambientais."]].map(([n,t,d])=><article key={n} className={card}><span className="text-primary font-bold">ODS {n}</span><h3 className="font-title-md text-title-md">{t}</h3><p>{d}</p></article>)}</div></div></section>
<section className="max-w-[1280px] mx-auto px-gutter py-space-xl"><article className={card}><h2 className="font-headline-sm text-headline-sm">Como os indicadores são calculados</h2><p>Os dados vêm dos registros da plataforma. A reutilização é declarada pelo anunciante; o peso é opcional e estimado. Os indicadores não comprovam redução de descarte, emissões de CO₂ ou economia financeira. Durante o piloto, registros de teste podem estar incluídos.</p><a href="/catalogo" className="bg-primary text-on-primary rounded-lg px-4 py-2 w-fit">Explorar materiais em Coxim</a></article></section>
</main>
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
<a className={"hover:text-primary transition-colors"} href={"/impacto"}>{"Painel de Impacto"}</a>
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
