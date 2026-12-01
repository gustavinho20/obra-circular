"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Stats = {total_usuarios:number; total_anuncios:number; denuncias_pendentes:number; denuncias_resolvidas:number; reutilizacoes_confirmadas:number; analises_ia_hoje:number; analises_ia_total:number};
type Usuario = {id:string; nome:string; tipo_perfil:string; cidade:string; criado_em:string};
type Material = {id:string; titulo:string; descricao:string; categoria:string; anunciante:string; bairro:string; status:string; modalidade:string; quantidade:number; unidade:string; preco:number|null};
type Denuncia = {id:string; material_id:string; material_titulo:string; denunciante:string; motivo:string; descricao:string|null; status:string; criado_em:string};
type Uso = {data_uso:string; total_analises:number; usuarios:number};
type Auditoria = {id:string; administrador:string; material:string; acao:string; motivo:string; criado_em:string};
type Dados = {usuarios:Usuario[]; materiais:Material[]; denuncias:Denuncia[]; uso_ia:Uso[]};
type Moderacao = {anuncios_visiveis:number; anuncios_ocultos:number; moderacao:{id:string; moderacao:string}[]; auditoria:Auditoria[]};
type Painel = {stats:Stats; dados:Dados; mod:Moderacao};
type Acao = {tipo:"material"|"denuncia"; id:string; valor:string; titulo:string};
const card="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-4";
const campo="w-full rounded-lg bg-surface-container-low px-3 py-2 outline-none focus:ring-2 focus:ring-primary";
const botao="rounded-lg bg-primary text-on-primary px-4 py-2 font-semibold disabled:opacity-50";
const neutro="rounded-lg bg-surface-container-high px-3 py-2 font-semibold disabled:opacity-50";
const labels:Record<string,string>={cidadao:"Cidadão",profissional:"Profissional",empresa:"Empresa",disponivel:"Disponível",reservado:"Reservado",concluido:"Concluído",visivel:"Visível",oculto:"Oculto",pendente:"Pendente",em_analise:"Em análise",resolvida:"Resolvida",rejeitada:"Rejeitada",ocultar:"Ocultar",restaurar:"Restaurar",analisar_denuncia:"Denúncia em análise",resolver_denuncia:"Denúncia resolvida",rejeitar_denuncia:"Denúncia rejeitada",informacao_falsa:"Informação falsa",material_perigoso:"Material perigoso",anuncio_inadequado:"Anúncio inadequado",fraude:"Fraude",outro:"Outro",venda:"Venda",troca:"Troca",doacao:"Doação"};
const label=(v:string)=>labels[v]||v;
const num=(v:number)=>Number(v).toLocaleString("pt-BR");
const data=(v:string)=>new Date(v).toLocaleString("pt-BR",{timeZone:"America/Campo_Grande"});
function Icon({nome}:{nome:string}){return <span aria-hidden="true" className="material-symbols-outlined text-primary">{nome}</span>}
export default function AdminPage(){
 const [painel,setPainel]=useState<Painel|null>(null);
 const [carregando,setCarregando]=useState(true);
 const [negado,setNegado]=useState(false);
 const [erro,setErro]=useState("");
 const [aviso,setAviso]=useState("");
 const [busca,setBusca]=useState("");
 const [tipo,setTipo]=useState("");
 const [buscaMaterial,setBuscaMaterial]=useState("");
 const [acao,setAcao]=useState<Acao|null>(null);
 const [motivo,setMotivo]=useState("");
 const [ocupado,setOcupado]=useState(false);
 const trava=useRef(false);
 const versao=useRef(0);
 const carregar=useCallback(async()=>{
  const atual=++versao.current;
  setCarregando(true);setErro("");setNegado(false);setPainel(null);
  try{
   const {data:auth,error:authError}=await supabase.auth.getUser();
   if(atual!==versao.current)return;
   if(authError||!auth.user){setNegado(true);return;}
   const perm=await supabase.rpc("eh_administrador");
   if(atual!==versao.current)return;
   if(perm.error)throw perm.error;
   if(perm.data!==true){setNegado(true);return;}
   const [s,d,m]=await Promise.all([supabase.rpc("obter_dados_admin"),supabase.rpc("listar_dados_admin"),supabase.rpc("obter_moderacao_admin")]);
   if(atual!==versao.current)return;
   for(const r of [s,d,m])if(r.error)throw r.error;
   if(!s.data||!d.data||!m.data)throw new Error("Dados ausentes");
   setPainel({stats:s.data as Stats,dados:d.data as Dados,mod:m.data as Moderacao});
  }catch(e){if(atual===versao.current){setPainel(null);setNegado(!!(e&&typeof e==="object"&&"code" in e&&e.code==="42501"));setErro("Não foi possível carregar os dados administrativos. Verifique a sessão e tente novamente.");}}
  finally{if(atual===versao.current)setCarregando(false);}
 },[]);
 const invalidarCarga=useCallback(()=>{++versao.current;},[]);
 useEffect(()=>{
  const {data:{subscription}}=supabase.auth.onAuthStateChange((evento)=>{
   if(evento==="SIGNED_OUT"||evento==="USER_UPDATED"){
    invalidarCarga();setPainel(null);setAcao(null);setNegado(false);setCarregando(false);setErro("Sessão alterada. Atualize os dados para verificar seu acesso.");
   }
  });
  const inicio=setTimeout(()=>{void carregar();},0);
  return()=>{clearTimeout(inicio);invalidarCarga();subscription.unsubscribe();};
 },[carregar,invalidarCarga]);
 function abrir(a:Acao){setAcao(a);setMotivo("");setErro("");setAviso("");}
 async function executar(){
  if(!acao||trava.current||motivo.trim().length<5||motivo.trim().length>500)return;
  trava.current=true;setOcupado(true);setErro("");setAviso("");
  try{
   const r=acao.tipo==="material"?await supabase.rpc("moderar_material",{p_material_id:acao.id,p_acao:acao.valor,p_motivo:motivo.trim()}):await supabase.rpc("gerenciar_denuncia",{p_denuncia_id:acao.id,p_status:acao.valor,p_motivo:motivo.trim()});
   if(r.error)throw r.error;
   if(r.data!==true)throw new Error("Ação não confirmada");
   setAcao(null);setMotivo("");setAviso("Ação registrada na auditoria.");await carregar();
  }catch(e){if(e&&typeof e==="object"&&"code" in e&&e.code==="42501"){setPainel(null);setAcao(null);setNegado(true);}setErro("Não foi possível concluir a ação. Confira as permissões e o estado atual do registro.");}
  finally{trava.current=false;setOcupado(false);}
 }
 const moderacoes=new Map(painel?.mod.moderacao.map(m=>[m.id,m.moderacao])??[]);
 const usuarios=painel?.dados.usuarios.filter(u=>(!tipo||u.tipo_perfil===tipo)&&`${u.nome} ${u.cidade}`.toLocaleLowerCase("pt-BR").includes(busca.toLocaleLowerCase("pt-BR")))??[];
 const materiais=painel?.dados.materiais.filter(m=>`${m.titulo} ${m.categoria} ${m.anunciante}`.toLocaleLowerCase("pt-BR").includes(buscaMaterial.toLocaleLowerCase("pt-BR")))??[];
 return <div className="min-h-screen bg-surface text-on-surface font-body-md">
 <header className="sticky top-0 z-50 bg-surface-container-lowest shadow-sm"><div className="max-w-[1280px] mx-auto px-gutter py-4 flex flex-wrap items-center justify-between gap-4"><Link href="/" className="flex items-center gap-3"><span className="material-symbols-outlined bg-green-700 text-white rounded-xl p-2">recycling</span><div><strong className="text-primary">Obra Circular</strong><p className="text-xs">Do desperdício à oportunidade</p></div></Link><nav className="flex flex-wrap gap-4 text-sm"><Link href="/catalogo">Catálogo</Link><Link href="/impacto">Impacto</Link><Link href="/painel">Minha conta</Link></nav></div></header>
 <main className="max-w-[1280px] mx-auto px-gutter py-space-xl flex flex-col gap-space-lg">
 <section className="flex flex-wrap justify-between items-end gap-4"><div><p className="text-primary font-semibold uppercase text-sm">Administração Central · Coxim, MS</p><h1 className="font-headline-lg text-headline-lg font-bold">Painel de Gestão &amp; Moderação</h1><p className="text-on-surface-variant">Acompanhe a plataforma e registre decisões administrativas.</p></div><button className={botao} disabled={carregando||ocupado} onClick={()=>void carregar()}>Atualizar dados</button></section>
 {erro&&<p role="alert" className="rounded-lg bg-red-50 text-red-800 p-3">{erro}</p>}{aviso&&<p role="status" className="rounded-lg bg-green-50 text-green-900 p-3">{aviso}</p>}
 {carregando?<p role="status">Verificando permissões e carregando dados...</p>:negado?<section className={card}><Icon nome="lock"/><h2 className="font-bold text-xl">Acesso negado</h2><p>Esta área é exclusiva de administradores autorizados.</p><Link className="text-primary underline" href="/login">Entrar com outra conta</Link></section>:painel?<>
 <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{[["Usuários cadastrados",painel.stats.total_usuarios,"group"],["Anúncios disponíveis e visíveis",painel.mod.anuncios_visiveis,"inventory_2"],["Anúncios ocultos",painel.mod.anuncios_ocultos,"visibility_off"],["Denúncias abertas",painel.stats.denuncias_pendentes,"flag"],["Denúncias encerradas",painel.stats.denuncias_resolvidas,"fact_check"],["Reutilizações registradas",painel.stats.reutilizacoes_confirmadas,"recycling"],["Solicitações de IA hoje",painel.stats.analises_ia_hoje,"psychology"],["Solicitações de IA acumuladas",painel.stats.analises_ia_total,"monitoring"]].map(([t,v,i])=><div key={String(t)} className={card}><div className="flex justify-between gap-2"><span className="text-sm">{t}</span><Icon nome={String(i)}/></div><strong className="text-3xl text-primary">{num(Number(v))}</strong></div>)}</section>
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start"><section className={card+" lg:col-span-7"}><h2 className="font-headline-sm text-headline-sm">Moderação de anúncios</h2><p className="text-sm">Até 100 anúncios recentes. Ocultar não altera o status comercial.</p><input className={campo} placeholder="Buscar material ou anunciante" value={buscaMaterial} onChange={e=>setBuscaMaterial(e.target.value)}/>{materiais.length===0&&<p>Nenhum anúncio encontrado.</p>}{materiais.map(m=>{const mod=moderacoes.get(m.id);return <article key={m.id} className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2"><strong className="break-words">{m.titulo}</strong><p className="text-sm break-words">{m.anunciante} · {m.bairro} · {m.categoria}</p><p className="text-sm break-words whitespace-pre-wrap">{m.descricao}</p><p className="text-sm">{num(m.quantidade)} {m.unidade} · {label(m.modalidade)} · {label(m.status)} · {mod?label(mod):"Moderação não carregada"}</p>{m.status!=="concluido"&&mod&&<button className={neutro} disabled={ocupado} onClick={()=>abrir({tipo:"material",id:m.id,valor:mod==="oculto"?"restaurar":"ocultar",titulo:m.titulo})}>{mod==="oculto"?"Restaurar anúncio":"Ocultar anúncio"}</button>}</article>})}</section>
 <section className={card+" lg:col-span-5"}><h2 className="font-headline-sm text-headline-sm">Gerenciamento de denúncias</h2><p className="text-sm">Até 100 registros, priorizando os abertos.</p>{painel.dados.denuncias.length===0&&<p>Nenhuma denúncia registrada.</p>}{painel.dados.denuncias.map(d=><article key={d.id} className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2"><strong>{label(d.motivo)} · {label(d.status)}</strong><p className="break-words">{d.material_titulo}</p><p className="text-sm break-words whitespace-pre-wrap">{d.descricao||"Sem descrição adicional"}</p><p className="text-xs">{d.denunciante} · {data(d.criado_em)}</p>{["pendente","em_analise"].includes(d.status)&&<div className="flex flex-wrap gap-2">{["em_analise","resolvida","rejeitada"].filter(v=>v!==d.status).map(v=><button key={v} className={neutro} disabled={ocupado} onClick={()=>abrir({tipo:"denuncia",id:d.id,valor:v,titulo:d.material_titulo})}>{v==="em_analise"?"Analisar":v==="resolvida"?"Resolver":"Rejeitar"}</button>)}</div>}</article>)}</section></div>
 <section className={card}><h2 className="font-headline-sm text-headline-sm">Gerenciamento de usuários</h2><p className="text-sm">Consulta dos 100 perfis mais recentes. Alteração de contas não disponível nesta versão.</p><div className="grid sm:grid-cols-2 gap-3"><input className={campo} placeholder="Buscar nome ou cidade" value={busca} onChange={e=>setBusca(e.target.value)}/><select className={campo} value={tipo} onChange={e=>setTipo(e.target.value)}><option value="">Todos os perfis</option>{["cidadao","profissional","empresa"].map(v=><option key={v} value={v}>{label(v)}</option>)}</select></div><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-surface-container-low"><th className="p-3">Nome</th><th className="p-3">Perfil</th><th className="p-3">Cidade</th><th className="p-3">Cadastro</th></tr></thead><tbody>{usuarios.map(u=><tr key={u.id} className="border-b border-outline/20"><td className="p-3">{u.nome}</td><td className="p-3">{label(u.tipo_perfil)}</td><td className="p-3">{u.cidade}</td><td className="p-3">{data(u.criado_em)}</td></tr>)}</tbody></table>{usuarios.length===0&&<p className="p-3">Nenhum perfil encontrado.</p>}</div></section>
 <section className={card}><h2 className="font-headline-sm text-headline-sm">Monitoramento da IA</h2><p className="text-sm">Solicitações registradas nos últimos 30 dias, incluindo falhas. Não representam chamadas individuais ao Gemini.</p>{painel.dados.uso_ia.length===0&&<p>Nenhum uso registrado no período.</p>}{painel.dados.uso_ia.map(u=><div key={u.data_uso} className="flex flex-col sm:flex-row justify-between gap-2 bg-surface-container-low rounded-lg p-3"><span>{u.data_uso.split("-").reverse().join("/")}</span><strong>{num(u.total_analises)} solicitações</strong><span>{num(u.usuarios)} usuários</span></div>)}</section>
 <section className={card}><h2 className="font-headline-sm text-headline-sm">Histórico de auditoria</h2><p className="text-sm">Últimas 100 decisões administrativas.</p>{painel.mod.auditoria.length===0&&<p>Nenhuma ação registrada.</p>}{painel.mod.auditoria.map(a=><article key={a.id} className="bg-surface-container-low rounded-lg p-3"><strong>{label(a.acao)} · {a.material}</strong><p className="whitespace-pre-wrap break-words">{a.motivo}</p><p className="text-xs">{a.administrador} · {data(a.criado_em)}</p></article>)}</section>
 </>:<p>Nenhum dado carregado. Use Atualizar dados.</p>}
 {acao&&painel&&<div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-4"><section role="dialog" aria-modal="true" aria-label="Confirmar decisão administrativa" className={card+" w-full max-w-lg"}><h2 className="text-xl font-bold">Confirmar: {label(acao.valor)}</h2><p className="break-words">{acao.titulo}</p><label>Justificativa (5 a 500 caracteres)<textarea className={campo} rows={4} maxLength={500} value={motivo} disabled={ocupado} onChange={e=>setMotivo(e.target.value)}/></label>{erro&&<p role="alert" className="text-red-700">{erro}</p>}<div className="flex flex-wrap gap-3"><button className={neutro} disabled={ocupado} onClick={()=>setAcao(null)}>Cancelar</button><button className={botao} disabled={ocupado||motivo.trim().length<5} onClick={()=>void executar()}>{ocupado?"Registrando...":"Confirmar decisão"}</button></div></section></div>}
 </main><footer className="bg-surface-container-low p-space-lg text-center text-sm">© 2026 Obra Circular · Coxim / Mato Grosso do Sul</footer></div>;
}
