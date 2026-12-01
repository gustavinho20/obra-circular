"use client";
import { useState, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
 const router = useRouter();
 const [mostrarSenha, setMostrarSenha] = useState(false);
 const [carregando, setCarregando] = useState(false);
 const [erro, setErro] = useState("");
 const enviando = useRef(false);

 async function entrar(event: FormEvent<HTMLFormElement>) {
   event.preventDefault();
   if (enviando.current) return;
   const form = new FormData(event.currentTarget);
   const email = String(form.get("email") ?? "").trim();
   const password = String(form.get("password") ?? "");
   enviando.current = true;
   setCarregando(true);
   setErro("");
   try {
     const { error } = await supabase.auth.signInWithPassword({ email, password });
     if (error) {
       if (error.code === "email_not_confirmed") {
         setErro("Confirme seu e-mail antes de entrar.");
       } else if (error.code === "invalid_credentials") {
         setErro("E-mail ou senha incorretos.");
       } else {
         setErro("Não foi possível entrar. Tente novamente.");
       }
       return;
     }
     router.replace("/painel");
     router.refresh();
   } catch {
     setErro("Falha na comunicação. Verifique sua conexão e tente novamente.");
   } finally {
     enviando.current = false;
     setCarregando(false);
   }
 }

 return (
 <div className="bg-surface font-body-md text-on-surface antialiased">
<div className="fixed bottom-3 left-3 z-[60] max-w-[90vw] rounded-lg bg-white px-4 py-2 text-xs text-primary shadow-lg border border-primary/20" role="note">Versão de testes: login disponível. Demais funcionalidades em desenvolvimento.</div>
<header className={"fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(21,128,61,0.06)]"}><div className={"h-20 max-w-[1280px] mx-auto px-gutter flex items-center justify-between gap-space-md"}><div className={"flex items-center gap-space-md shrink-0"}><div className={"flex items-center gap-space-sm"}><div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white"}><span className={"material-symbols-outlined text-[28px]"}>{"recycling"}</span></div><div className={"flex flex-col"}><span className={"font-title-md text-title-md text-primary tracking-tight"}>{"Obra Circular"}</span><span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Do desperdício à oportunidade"}</span></div></div><div className={"hidden xl:flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"}><span className={"material-symbols-outlined text-[16px] text-primary"}>{"location_on"}</span><span className={"font-label-md text-label-md text-on-surface font-semibold"}>{"Coxim, MS"}</span><span className={"material-symbols-outlined text-[14px] text-outline"}>{"keyboard_arrow_down"}</span></div></div><div className={"hidden lg:flex items-center flex-1 max-w-md mx-space-sm"}><div className={"relative w-full flex items-center bg-surface-container-low rounded-lg px-space-sm py-1.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d]"}><span className={"material-symbols-outlined text-outline mr-space-xs text-[20px]"}>{"search"}</span><input className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} placeholder={"Buscar sobras, tijolos, telhas em Coxim..."} type={"text"} disabled /><button className={"flex items-center gap-1 bg-surface-container-high px-space-xs py-1 rounded text-primary hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0"} title={"Busca inteligente por imagem"} type={"button"} disabled><span className={"material-symbols-outlined text-[16px]"}>{"photo_camera"}</span><span className={"font-label-sm text-label-sm"}>{"IA"}</span></button></div></div><nav className={"hidden md:flex items-center gap-space-xs"} data-active-classes={"bg-primary-container text-on-primary font-semibold rounded-lg"}><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"inicio"} href={"/"}>{"Início"}</a><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"catalogo-de-materiais"} href={"/catalogo"}>{"Catálogo de Materiais"}</a><span className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"painel-de-impacto"} aria-disabled={"true"}>{"Painel de Impacto"}</span><span className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"meus-anuncios"} aria-disabled={"true"}>{"Meus Anúncios"}</span></nav><div className={"flex items-center gap-space-sm shrink-0"}><a className={"hidden sm:flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-2 rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.2)]"} data-path={"novo-anuncio"} href={"/anunciar"}><span className={"material-symbols-outlined text-[18px]"}>{"add_circle"}</span><span>{"Anunciar Materiais"}</span></a><button aria-label={"Favoritos"} className={"relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} type={"button"} disabled><span className={"material-symbols-outlined text-[22px]"}>{"favorite"}</span><span className={"absolute top-1.5 right-1.5 w-4 h-4 bg-secondary text-on-secondary rounded-full font-label-sm text-[10px] flex items-center justify-center font-bold"}>{"3"}</span></button><button aria-label={"Notificações"} className={"relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} type={"button"} disabled><span className={"material-symbols-outlined text-[22px]"}>{"notifications"}</span><span className={"absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"}></span></button><a href={"/login"} className={"font-semibold text-primary"}>{"Entrar"}</a></div></div></header><main className={"w-full pt-20 bg-surface min-h-[calc(100vh-20rem)]"}><div className={"flex flex-col w-full"}>
<section className={"relative w-full max-w-[1280px] mx-auto px-gutter py-space-xl flex items-center justify-center"}>
<div className={"absolute inset-0 pointer-events-none overflow-hidden rounded-xl"}>
<div className={"absolute -top-24 -left-24 w-96 h-96 bg-primary-fixed/30 rounded-full blur-3xl"}></div>
<div className={"absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-fixed/30 rounded-full blur-3xl"}></div>
</div>
<div className={"relative w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_-12px_rgba(15,23,42,0.12)] overflow-hidden"}>
<div className={"hidden lg:flex lg:col-span-5 relative flex-col justify-between p-space-xl bg-primary-container text-on-primary"}>
<div className={"absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"} data-alt={"Architectural photograph of reclaimed terracotta bricks, stacked sustainable timber beams, and lush green Pantanal foliage bathed in warm morning sunlight in Coxim, Mato Grosso do Sul. Minimalist, clean, regenerative construction aesthetic with deep forest green and warm earth tones."} style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCnJgRyt_jWGsimPoRujUxAGheLdGJ6ROJQtmBM6ppHlu29wCkPz4ngETg4KJXxThar8evFeAOtwnZT89LPQVdZlQ_wPPRcSHWSa4uQi3LF2GfklDKtRqa0ug0vpzOVECr0gn7ZfqPbgD62Td8XMgVwHTCT05h-Iyouyu0tFkzDj2gQbf0ELw1FVdLVAuyzng_bSc9Qa7TdF3-076p6r6jmjpl5rSpYFC_E-bRGS94')"}}></div>
<div className={"relative z-10 flex flex-col gap-space-sm"}>
<div className={"inline-flex items-center gap-space-xs bg-on-primary/15 backdrop-blur-md px-space-sm py-1 rounded-full w-fit"}>
<span className={"material-symbols-outlined text-[16px] text-primary-fixed"}>{"eco"}</span>
<span className={"font-label-sm text-label-sm text-on-primary"}>{"Coxim · Bacia do Alto Taquari"}</span>
</div>
<h2 className={"font-headline-md text-headline-md text-on-primary mt-space-sm"}>{"Construção regenerativa começa com cada material reaproveitado."}</h2>
<p className={"font-body-md text-body-md text-on-primary-container"}>{"Conecte-se à rede local de construtores, arquitetos e cidadãos que transformam sobras de obra em novas oportunidades."}</p>
</div>
<div className={"relative z-10 flex flex-col gap-space-md bg-on-primary/10 backdrop-blur-md p-space-md rounded-xl"}>
<div className={"flex items-center justify-between"}>
<span className={"font-label-sm text-label-sm text-primary-fixed uppercase"}>{"Impacto em Coxim (exemplo fictício)"}</span>
<span className={"material-symbols-outlined text-[18px] text-primary-fixed"}>{"trending_up"}</span>
</div>
<div className={"grid grid-cols-2 gap-space-sm"}>
<div className={"flex flex-col"}>
<span className={"font-headline-sm text-headline-sm text-on-primary"}>{"14,8 t"}</span>
<span className={"font-label-sm text-label-sm text-on-primary-container"}>{"Resíduos evitados"}</span>
</div>
<div className={"flex flex-col"}>
<span className={"font-headline-sm text-headline-sm text-on-primary"}>{"320+"}</span>
<span className={"font-label-sm text-label-sm text-on-primary-container"}>{"Obras conectadas"}</span>
</div>
</div>
</div>
</div>
<div className={"col-span-1 lg:col-span-7 p-space-lg sm:p-space-xl flex flex-col justify-center"}>
<div className={"flex flex-col gap-space-xs mb-space-lg"}>
<div className={"flex items-center gap-space-xs text-primary"}>
<span className={"material-symbols-outlined text-[20px]"}>{"recycling"}</span>
<span className={"font-label-sm text-label-sm uppercase tracking-wider"}>{"Acesso à Plataforma"}</span>
</div>
<h1 className={"font-headline-lg text-headline-lg text-on-surface"}>{"Entrar na Obra Circular"}</h1>
<p className={"font-body-md text-body-md text-on-surface-variant"}>{"Acesse sua conta para anunciar sobras, reservar materiais e acompanhar o impacto da economia circular em Coxim-MS."}</p>
</div>
<form className={"flex flex-col gap-space-md"} id={"loginForm"} onSubmit={entrar}>
<div className={"flex flex-col gap-space-xs"}>
<label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"email"}>{"E-mail"}</label>
<div className={"relative flex items-center bg-surface-container-low rounded-lg px-space-sm py-2.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d] transition-all"}>
<span className={"material-symbols-outlined text-outline text-[20px] mr-space-sm"}>{"mail"}</span>
<input autoComplete={"email"} className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} id={"email"} name={"email"} placeholder={"seuemail@exemplo.com.br"} required type={"email"} disabled={carregando} />
</div>
</div>
<div className={"flex flex-col gap-space-xs"}>
<div className={"flex items-center justify-between"}>
<label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"password"}>{"Senha"}</label>
<span className={"font-label-md text-label-md text-primary hover:text-primary-container transition-colors"} id={"forgotPasswordLink"} aria-disabled={"true"}>{"Recuperação de senha em breve"}</span>
</div>
<div className={"relative flex items-center bg-surface-container-low rounded-lg px-space-sm py-2.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d] transition-all"}>
<span className={"material-symbols-outlined text-outline text-[20px] mr-space-sm"}>{"lock"}</span>
<input autoComplete={"current-password"} className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} id={"password"} name={"password"} placeholder={"Digite sua senha"} required type={mostrarSenha ? "text" : "password"} disabled={carregando} />
<button aria-label={mostrarSenha ? "Ocultar senha" : "Visualizar senha"} aria-pressed={mostrarSenha} className={"p-1 rounded-md text-outline hover:text-primary hover:bg-surface-container transition-colors"} id={"togglePassword"} type={"button"} onClick={() => setMostrarSenha((valor) => !valor)}>
<span className={"material-symbols-outlined text-[20px]"} id={"togglePasswordIcon"}>{mostrarSenha ? "visibility_off" : "visibility"}</span>
</button>
</div>
</div>

<button className={"w-full mt-space-xs bg-primary-container hover:bg-primary text-on-primary py-3 px-space-lg rounded-lg font-label-lg text-label-lg flex items-center justify-center gap-space-xs shadow-[0_4px_12px_rgba(21,128,61,0.25)] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"} type={"submit"} disabled={carregando}>
<span>{carregando ? "Entrando..." : "Entrar"}</span>
<span className={"material-symbols-outlined text-[20px]"}>{"arrow_forward"}</span>
</button>
{erro && <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-lg p-3">{erro}</p>}
</form>
<div className={"relative flex items-center justify-center my-space-lg"}>
<div className={"w-full h-px bg-surface-container-high"}></div>
<span className={"absolute bg-surface-container-lowest px-space-sm font-label-md text-label-md text-outline"}>{"ou"}</span>
</div>
<div className={"flex flex-col sm:flex-row items-center justify-center gap-space-xs bg-surface-container-low p-space-md rounded-xl text-center"}>
<span className={"font-body-md text-body-md text-on-surface-variant"}>{"Ainda não tem conta?"}</span>
<a className={"font-label-lg text-label-lg text-primary hover:text-primary-container underline underline-offset-4 transition-colors"} href={"/cadastro"}>{"Criar conta gratuitamente"}</a>
</div>
</div>
</div>
</section>
</div>
</main><footer className={"w-full bg-surface-container-low mt-space-xl"}><div className={"max-w-[1280px] mx-auto px-gutter py-space-xl"}><div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-lg"}><div className={"lg:col-span-2 flex flex-col gap-space-sm"}><div className={"flex items-center gap-space-sm"}><div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white"}><span className={"material-symbols-outlined text-[28px]"}>{"recycling"}</span></div><span className={"font-headline-sm text-headline-sm text-primary font-bold"}>{"Obra Circular"}</span></div><p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>{"Pioneirismo em economia circular para a construção civil de Coxim e Bacia do Alto Taquari. Transformando sobras construtivas em novas oportunidades econômicas e preservando os recursos naturais pantaneiros."}</p><div className={"flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-lg w-fit mt-space-xs"}><span className={"material-symbols-outlined text-primary text-[18px]"}>{"verified_user"}</span><span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>{"Proposta de economia circular local"}</span></div></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Categorias em Destaque"}</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Tijolos & Alvenaria"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Telhas & Coberturas"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Madeiras de Reuso"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Pisos & Revestimentos"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Portas & Esquadrias"}</span></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Plataforma"}</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><a className={"hover:text-primary transition-colors"} href={"/catalogo"}>{"Catálogo de Materiais"}</a></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Painel de Descarbonização"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Regulamentação de Descarte"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Termos de Doação e Venda"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Guia do Construtor Consciente"}</span></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Central de Apoio"}</span><p className={"font-body-md text-body-md text-on-surface-variant"}>{"Dúvidas sobre coleta, triagem ou anúncio de lotes em Coxim, MS:"}</p><span className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-sm py-2 rounded-lg font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.04)]"}>{"Contato a configurar"}</span><span className={"font-label-sm text-label-sm text-outline"}>{"Atendimento: Seg a Sex, 07:30 às 17:00"}</span></div></div><div className={"pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm"}><p>{"© 2026 Obra Circular · Coxim / Mato Grosso do Sul. Todos os direitos reservados."}</p><div className={"flex items-center gap-space-md"}><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Privacidade"}</span><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Termos de Uso"}</span><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Segurança Ambiental"}</span></div></div></div></footer>
</div>
 );
}
