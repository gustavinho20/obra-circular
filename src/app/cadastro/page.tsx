"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function CadastroPage() {
  const [enviando, setEnviando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  async function cadastrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviando || sucesso) return;
    const form = new FormData(event.currentTarget);
    const nome = String(form.get("nome") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const senha = String(form.get("senha") ?? "");
    const whatsapp = String(form.get("whatsapp") ?? "").replace(/\D/g, "");
    const tipo_perfil = String(form.get("perfil") ?? "");
    setMensagem("");
    if (!nome || !email || senha.length < 8 || !/^\d{10,11}$/.test(whatsapp) || !["cidadao", "profissional", "empresa"].includes(tipo_perfil) || !form.has("termos")) {
      setMensagem("Confira os campos: informe o WhatsApp com DDD, senha de pelo menos 8 caracteres e aceite as condições do teste.");
      return;
    }
    setEnviando(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email, password: senha,
        options: { data: { nome, whatsapp: "55" + whatsapp, tipo_perfil } },
      });
      if (error) {
        setMensagem("Não foi possível cadastrar: " + error.message);
        return;
      }
      setSucesso(true);
      setMensagem(data.session
        ? "Cadastro realizado! Sua sessão está ativa."
        : "Solicitação recebida. Confira seu e-mail para confirmar a conta, se necessário.");
    } catch {
      setMensagem("Falha na comunicação. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }
 return (
 <div className="bg-surface font-body-md text-on-surface antialiased">
<div className="fixed bottom-3 left-3 z-[60] max-w-[90vw] rounded-lg bg-white px-4 py-2 text-xs text-primary shadow-lg border border-primary/20" role="note">Versão de teste: cadastro real. Indicadores ilustrativos.</div>
<header className={"fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(21,128,61,0.06)]"}><div className={"h-20 max-w-[1280px] mx-auto px-gutter flex items-center justify-between gap-space-md"}><div className={"flex items-center gap-space-md shrink-0"}><div className={"flex items-center gap-space-sm"}><div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white"}><span className={"material-symbols-outlined text-[28px]"}>{"recycling"}</span></div><div className={"flex flex-col"}><span className={"font-title-md text-title-md text-primary tracking-tight"}>{"Obra Circular"}</span><span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Do desperdício à oportunidade"}</span></div></div><div className={"hidden xl:flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"}><span className={"material-symbols-outlined text-[16px] text-primary"}>{"location_on"}</span><span className={"font-label-md text-label-md text-on-surface font-semibold"}>{"Coxim, MS"}</span><span className={"material-symbols-outlined text-[14px] text-outline"}>{"keyboard_arrow_down"}</span></div></div><div className={"hidden lg:flex items-center flex-1 max-w-md mx-space-sm"}><div className={"relative w-full flex items-center bg-surface-container-low rounded-lg px-space-sm py-1.5 focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d]"}><span className={"material-symbols-outlined text-outline mr-space-xs text-[20px]"}>{"search"}</span><input className={"w-full bg-transparent border-0 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} placeholder={"Buscar sobras, tijolos, telhas em Coxim..."} type={"text"} disabled /><button className={"flex items-center gap-1 bg-surface-container-high px-space-xs py-1 rounded text-primary hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0"} title={"Busca inteligente por imagem"} type={"button"} disabled><span className={"material-symbols-outlined text-[16px]"}>{"photo_camera"}</span><span className={"font-label-sm text-label-sm"}>{"IA"}</span></button></div></div><nav className={"hidden md:flex items-center gap-space-xs"} data-active-classes={"bg-primary-container text-on-primary font-semibold rounded-lg"}><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"inicio"} href={"/"}>{"Início"}</a><a className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"catalogo-de-materiais"} href={"/catalogo"}>{"Catálogo de Materiais"}</a><span className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"painel-de-impacto"} aria-disabled={"true"}>{"Painel de Impacto"}</span><span className={"px-space-sm py-1.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} data-path={"meus-anuncios"} aria-disabled={"true"}>{"Meus Anúncios"}</span></nav><div className={"flex items-center gap-space-sm shrink-0"}><a className={"hidden sm:flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-2 rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.2)]"} data-path={"novo-anuncio"} href={"/anunciar"}><span className={"material-symbols-outlined text-[18px]"}>{"add_circle"}</span><span>{"Anunciar Materiais"}</span></a><button aria-label={"Favoritos"} className={"relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} type={"button"} disabled><span className={"material-symbols-outlined text-[22px]"}>{"favorite"}</span><span className={"absolute top-1.5 right-1.5 w-4 h-4 bg-secondary text-on-secondary rounded-full font-label-sm text-[10px] flex items-center justify-center font-bold"}>{"3"}</span></button><button aria-label={"Notificações"} className={"relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"} type={"button"} disabled><span className={"material-symbols-outlined text-[22px]"}>{"notifications"}</span><span className={"absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"}></span></button><a href={"/login"} className={"font-semibold text-primary"}>{"Entrar"}</a></div></div></header><main className={"w-full pt-20 bg-surface min-h-[calc(100vh-20rem)]"}><div className={"flex flex-col w-full"}>
<section className={"relative w-full py-space-xl px-gutter-sm md:px-gutter overflow-hidden"}>
<div className={"absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"}></div>
<div className={"absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-tertiary-fixed/20 blur-3xl pointer-events-none"}></div>
<div className={"max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center"}>
<div className={"lg:col-span-5 flex flex-col gap-space-lg"}>
<div className={"inline-flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1.5 rounded-full w-fit shadow-sm"}>
<span className={"w-2 h-2 rounded-full bg-primary-container animate-pulse"}></span>
<span className={"font-label-sm text-label-sm text-primary uppercase tracking-wider"}>{"Economia Circular · Coxim, MS"}</span>
</div>
<h1 className={"font-display-lg text-display-lg text-on-surface leading-tight"}>{"\n          Construa o futuro do "}<span className={"text-primary"}>{"Pantanal"}</span>{" sem desperdício.\n        "}</h1>
<p className={"font-body-lg text-body-lg text-on-surface-variant"}>{"\n          Conecte-se à rede local de reaproveitamento de materiais da construção civil. Economize na sua obra, gere renda extra com sobras e ajude a preservar a Bacia do Alto Taquari.\n        "}</p>
<div className={"grid grid-cols-2 gap-space-md pt-space-sm"}>
<div className={"bg-surface-container-lowest p-space-md rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04),0_1px_2px_rgba(21,128,61,0.02)]"}>
<div className={"flex items-center gap-space-xs text-primary mb-1"}>
<span className={"material-symbols-outlined text-[20px]"}>{"recycling"}</span>
<span className={"font-headline-sm text-headline-sm font-bold"}>{"+42t"}</span>
</div>
<p className={"font-label-md text-label-md text-on-surface-variant"}>{"Materiais reaproveitados em Coxim"}</p>
</div>
<div className={"bg-surface-container-lowest p-space-md rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04),0_1px_2px_rgba(21,128,61,0.02)]"}>
<div className={"flex items-center gap-space-xs text-secondary mb-1"}>
<span className={"material-symbols-outlined text-[20px]"}>{"groups"}</span>
<span className={"font-headline-sm text-headline-sm font-bold"}>{"380+"}</span>
</div>
<p className={"font-label-md text-label-md text-on-surface-variant"}>{"Moradores e profissionais ativos"}</p>
</div>
</div>
<div className={"relative rounded-xl overflow-hidden shadow-md h-48 hidden lg:block"}>
<img className={"w-full h-full object-cover"} data-alt={"A bright, sunlit sustainable construction site in Coxim, Mato Grosso do Sul, showing neatly stacked reclaimed terracotta bricks, wooden beams, and green Pantanal foliage in the background. Clean architectural photography, natural morning light, warm earthy tones mixed with lush forest greens."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuC7DlpwKm5XLJN4Ror2l_qOCTmJCvUedQUmh9Em6GDjywg2TkwJQDPjwfoWDGU3a8dUR5tYTx0dis0edmtKCe6WKBX_gn7bYYRFJX0LClM0OCKifHlrdYkUyDpthQD5_pgYNWkjxk5QlsbUY19B8aiTKvW7RR7hhhjTlyaLqaYW-qzBF2NYh12-t0Ptxx7EdGcssAUb_k5w4dYPDze7yBYpMSNugtEA3wih1az8wmM"} alt={"Ilustração de materiais de construção"} />
<div className={"absolute inset-0 bg-gradient-to-t from-on-surface/70 via-on-surface/20 to-transparent flex items-end p-space-md"}>
<div className={"flex items-center gap-space-xs text-surface-container-lowest"}>
<span className={"material-symbols-outlined text-[18px] text-primary-fixed"}>{"verified"}</span>
<span className={"font-label-md text-label-md"}>{"Projeto piloto de triagem e reuso local"}</span>
</div>
</div>
</div>
</div>
<div className={"lg:col-span-7"}>
<div className={"bg-surface-container-lowest rounded-xl p-space-lg md:p-space-xl shadow-[0_8px_24px_-4px_rgba(21,128,61,0.08),0_4px_8px_-2px_rgba(15,23,42,0.03)] relative overflow-hidden"}>
<div className={"absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-primary-container to-tertiary-fixed-dim"}></div>
<div className={"mb-space-lg"}>
<h2 className={"font-headline-lg text-headline-lg text-on-surface mb-space-xs"}>{"Criar Conta na Obra Circular"}</h2>
<p className={"font-body-md text-body-md text-on-surface-variant"}>{"\n              Junte-se a moradores, pedreiros, arquitetos e empresas de Coxim-MS para anunciar ou encontrar materiais de construção.\n            "}</p>
</div>
<form className={"flex flex-col gap-space-md"} id={"cadastroForm"} onSubmit={cadastrar}>
<div className={"flex flex-col gap-space-xs"}>
<span className={"font-label-lg text-label-lg text-on-surface"}>{"Qual é o seu perfil?"}</span>
<div className={"grid grid-cols-1 sm:grid-cols-3 gap-space-sm"}>
<label className={"relative cursor-pointer group"}>
<input defaultChecked className={"peer sr-only"} name={"perfil"} type={"radio"} value={"cidadao"} disabled={enviando || sucesso} />
<div className={"h-full p-space-md rounded-xl bg-surface-container-low peer-checked:bg-primary-fixed/30 transition-all flex flex-col gap-space-xs shadow-sm peer-checked:shadow-[0_0_0_2px_#15803d]"}>
<div className={"flex items-center justify-between"}>
<span className={"material-symbols-outlined text-[24px] text-primary"}>{"home_repair_service"}</span>
<span className={"w-4 h-4 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm"}>
<span className={"w-2 h-2 rounded-full bg-primary opacity-0 peer-checked:opacity-100 transition-opacity"}></span>
</span>
</div>
<span className={"font-label-lg text-label-lg text-on-surface mt-1"}>{"Cidadão"}</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Morador ou reforma residencial"}</span>
</div>
</label>
<label className={"relative cursor-pointer group"}>
<input className={"peer sr-only"} name={"perfil"} type={"radio"} value={"profissional"} disabled={enviando || sucesso} />
<div className={"h-full p-space-md rounded-xl bg-surface-container-low peer-checked:bg-primary-fixed/30 transition-all flex flex-col gap-space-xs shadow-sm peer-checked:shadow-[0_0_0_2px_#15803d]"}>
<div className={"flex items-center justify-between"}>
<span className={"material-symbols-outlined text-[24px] text-primary"}>{"engineering"}</span>
<span className={"w-4 h-4 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm"}>
<span className={"w-2 h-2 rounded-full bg-primary opacity-0 peer-checked:opacity-100 transition-opacity"}></span>
</span>
</div>
<span className={"font-label-lg text-label-lg text-on-surface mt-1"}>{"Profissional"}</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Pedreiro, arquiteto, engenheiro"}</span>
</div>
</label>
<label className={"relative cursor-pointer group"}>
<input className={"peer sr-only"} name={"perfil"} type={"radio"} value={"empresa"} disabled={enviando || sucesso} />
<div className={"h-full p-space-md rounded-xl bg-surface-container-low peer-checked:bg-primary-fixed/30 transition-all flex flex-col gap-space-xs shadow-sm peer-checked:shadow-[0_0_0_2px_#15803d]"}>
<div className={"flex items-center justify-between"}>
<span className={"material-symbols-outlined text-[24px] text-primary"}>{"domain"}</span>
<span className={"w-4 h-4 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm"}>
<span className={"w-2 h-2 rounded-full bg-primary opacity-0 peer-checked:opacity-100 transition-opacity"}></span>
</span>
</div>
<span className={"font-label-lg text-label-lg text-on-surface mt-1"}>{"Empresa"}</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-normal"}>{"Construtora, loja ou empreiteira"}</span>
</div>
</label>
</div>
</div>
<div className={"grid grid-cols-1 md:grid-cols-2 gap-space-md"}>
<div className={"flex flex-col gap-space-xs md:col-span-2"}>
<label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"nome"}>{"Nome completo"}</label>
<div className={"relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d] transition-all"}>
<span className={"material-symbols-outlined text-outline pl-space-sm text-[20px]"}>{"person"}</span>
<input className={"w-full bg-transparent px-space-sm py-3 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} id={"nome"} name={"nome"} placeholder={"Ex: Maria Aparecida da Silva"} required type={"text"} disabled={enviando || sucesso} />
</div>
</div>
<div className={"flex flex-col gap-space-xs"}>
<label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"email"}>{"E-mail"}</label>
<div className={"relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d] transition-all"}>
<span className={"material-symbols-outlined text-outline pl-space-sm text-[20px]"}>{"mail"}</span>
<input className={"w-full bg-transparent px-space-sm py-3 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} id={"email"} name={"email"} placeholder={"seu@email.com"} required type={"email"} disabled={enviando || sucesso} />
</div>
</div>
<div className={"flex flex-col gap-space-xs"}>
<label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"whatsapp"}>{"WhatsApp"}</label>
<div className={"relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d] transition-all"}>
<span className={"pl-space-sm text-primary flex items-center"}>
<svg aria-hidden={"true"} className={"w-5 h-5 fill-current"} viewBox={"0 0 24 24"}>
<path d={"M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"}></path>
</svg>
</span>
<input className={"w-full bg-transparent px-space-sm py-3 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} id={"whatsapp"} maxLength={15} name={"whatsapp"} placeholder={"(67) 99999-9999"} required type={"tel"} disabled={enviando || sucesso} />
</div>
</div>
<div className={"flex flex-col gap-space-xs md:col-span-2"}>
<label className={"font-label-lg text-label-lg text-on-surface"} htmlFor={"senha"}>{"Senha"}</label>
<div className={"relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest focus-within:shadow-[0_0_0_2px_#15803d] transition-all"}>
<span className={"material-symbols-outlined text-outline pl-space-sm text-[20px]"}>{"lock"}</span>
<input className={"w-full bg-transparent px-space-sm py-3 outline-none font-body-md text-body-md text-on-surface placeholder:text-outline"} id={"senha"} minLength={8} name={"senha"} placeholder={"Mínimo de 8 caracteres"} required type={mostrarSenha ? "text" : "password"} disabled={enviando || sucesso} />
<button aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"} className={"pr-space-sm text-outline hover:text-on-surface transition-colors"} id={"toggleSenha"} type={"button"} onClick={() => setMostrarSenha(v => !v)}>
<span className={"material-symbols-outlined text-[20px]"}>{mostrarSenha ? "visibility_off" : "visibility"}</span>
</button>
</div>
</div>
</div>
<label className={"flex items-start gap-space-sm cursor-pointer mt-space-xs"}>
<input className={"peer sr-only"} id={"termos"} name="termos" required type={"checkbox"} disabled={enviando || sucesso} />
<span className={"w-5 h-5 mt-0.5 rounded bg-surface-container-low peer-checked:bg-primary-container flex items-center justify-center shrink-0 transition-colors shadow-sm"}>
<span className={"material-symbols-outlined text-on-primary text-[16px] opacity-0 peer-checked:opacity-100"}>{"check"}</span>
</span>
<span className="font-body-md text-body-md text-on-surface-variant leading-snug">Concordo em participar do teste da Obra Circular. Meu nome, e-mail, WhatsApp e tipo de perfil serão usados para testar a conta. Não utilize dados de terceiros.</span>
</label>

<button className={"w-full bg-primary-container hover:bg-primary text-on-primary py-3.5 px-space-lg rounded-lg font-label-lg text-label-lg transition-all shadow-[0_4px_12px_rgba(21,128,61,0.25)] hover:shadow-[0_6px_16px_rgba(21,128,61,0.35)] flex items-center justify-center gap-space-xs mt-space-xs"} type="submit" disabled={enviando || sucesso}>
<span>{enviando ? "Cadastrando..." : "Criar minha conta"}</span>
<span className={"material-symbols-outlined text-[20px]"}>{"arrow_forward"}</span>
</button>
{mensagem && <p role="status" className={sucesso ? "text-green-700" : "text-red-700"}>{mensagem}</p>}
<div className={"text-center pt-space-sm"}>
<span className={"font-body-md text-body-md text-on-surface-variant"}>{"Já possui cadastro? "}</span>
<a className={"font-label-lg text-label-lg text-primary hover:underline"} href={"/login"}>{"Entrar"}</a>
</div>
</form>
</div>
</div>
</div>
</section>

</div></main><footer className={"w-full bg-surface-container-low mt-space-xl"}><div className={"max-w-[1280px] mx-auto px-gutter py-space-xl"}><div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-lg"}><div className={"lg:col-span-2 flex flex-col gap-space-sm"}><div className={"flex items-center gap-space-sm"}><div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white"}><span className={"material-symbols-outlined text-[28px]"}>{"recycling"}</span></div><span className={"font-headline-sm text-headline-sm text-primary font-bold"}>{"Obra Circular"}</span></div><p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>{"Pioneirismo em economia circular para a construção civil de Coxim e Bacia do Alto Taquari. Transformando sobras construtivas em novas oportunidades econômicas e preservando os recursos naturais pantaneiros."}</p><div className={"flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-lg w-fit mt-space-xs"}><span className={"material-symbols-outlined text-primary text-[18px]"}>{"verified_user"}</span><span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>{"Proposta de economia circular local"}</span></div></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Categorias em Destaque"}</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Tijolos & Alvenaria"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Telhas & Coberturas"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Madeiras de Reuso"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Pisos & Revestimentos"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Portas & Esquadrias"}</span></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Plataforma"}</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><a className={"hover:text-primary transition-colors"} href={"/catalogo"}>{"Catálogo de Materiais"}</a></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Painel de Descarbonização"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Regulamentação de Descarte"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Termos de Doação e Venda"}</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Guia do Construtor Consciente"}</span></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>{"Central de Apoio"}</span><p className={"font-body-md text-body-md text-on-surface-variant"}>{"Dúvidas sobre coleta, triagem ou anúncio de lotes em Coxim, MS:"}</p><span className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-sm py-2 rounded-lg font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.04)]"}>{"Contato a configurar"}</span><span className={"font-label-sm text-label-sm text-outline"}>{"Atendimento: Seg a Sex, 07:30 às 17:00"}</span></div></div><div className={"pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm"}><p>{"© 2026 Obra Circular · Coxim / Mato Grosso do Sul. Todos os direitos reservados."}</p><div className={"flex items-center gap-space-md"}><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Privacidade"}</span><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Termos de Uso"}</span><span className={"hover:text-primary transition-colors"} aria-disabled={"true"}>{"Segurança Ambiental"}</span></div></div></div></footer>
</div>
 );
}
