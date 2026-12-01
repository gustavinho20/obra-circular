"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-surface font-body-md text-on-surface antialiased">
<header className="sticky top-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl shadow-sm">
  <div className="max-w-[1280px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
    <Link href="/" className="flex min-w-0 items-center gap-2">
      <span className="material-symbols-outlined shrink-0 bg-green-700 text-white rounded-xl p-2 text-[28px]" aria-hidden="true">recycling</span>
      <div className="min-w-0"><span className="block font-bold text-primary">Obra Circular</span><span className="hidden sm:block text-xs text-on-surface-variant">Do desperdício à oportunidade</span></div>
    </Link>
    <div className="flex items-center gap-2">
      <Link href="/anunciar" className="flex items-center gap-1 rounded-lg bg-primary text-on-primary px-3 py-2 font-semibold text-sm"><span className="material-symbols-outlined" aria-hidden="true">add_circle</span><span>Anunciar</span></Link>
      <Link href="/painel" aria-label="Minha conta" className="flex items-center gap-1 text-primary p-2"><span className="material-symbols-outlined" aria-hidden="true">account_circle</span><span className="hidden sm:inline">Minha conta</span></Link>
    </div>
    <nav aria-label="Navegação principal" className="w-full flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
      <Link href="/" aria-current="page" className="text-primary">Início</Link>
      <Link href="/catalogo">Catálogo</Link>
      <Link href="/identificar">Identificar com IA</Link>
      <Link href="/impacto">Impacto</Link>
      <Link href="/painel">Meus anúncios e favoritos</Link>
      <span className="hidden lg:flex ml-auto items-center gap-1 text-on-surface-variant"><span className="material-symbols-outlined" aria-hidden="true">location_on</span>Coxim, MS</span>
    </nav>
  </div>
</header><main className="w-full bg-surface min-h-[calc(100vh-20rem)]"><div className={"flex flex-col w-full"}>

<section className={"relative w-full overflow-hidden bg-gradient-to-b from-surface via-surface-container-low/40 to-surface pb-space-xl"}>

<div className={"absolute -top-32 -left-20 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none"}></div>
<div className={"absolute top-1/3 -right-24 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none"}></div>
<div className={"max-w-[1280px] mx-auto px-gutter pt-space-lg"}>
<div className={"grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center"}>

<div className={"lg:col-span-7 flex flex-col gap-space-md"}>

<div className={"inline-flex items-center gap-space-xs bg-surface-container-lowest shadow-sm px-space-sm py-1.5 rounded-full w-fit"}>
<span className={"relative flex h-2.5 w-2.5"}>
<span className={"animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"}></span>
<span className={"relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"}></span>
</span>
<span className={"font-label-sm text-label-sm text-primary uppercase tracking-wider font-bold"}>Iniciativa pioneira em Coxim · Mato Grosso do Sul</span>
</div>

<h1 className={"font-display-lg text-3xl sm:text-5xl lg:text-display-lg text-on-surface tracking-tight font-extrabold max-w-2xl"}>
            Transforme sobras de obra em <span className={"text-primary underline decoration-primary-fixed decoration-wavy decoration-2"}>economia</span> e sustentabilidade real.
          </h1>

<p className={"font-body-lg text-body-lg text-on-surface-variant max-w-xl"}>
            Do desperdício à oportunidade: conectando reformas e construtoras para comprar, trocar e doar materiais excedentes no Vale do Taquari.
          </p>

<div className={"flex flex-wrap items-center gap-space-sm pt-space-xs"}>
<Link className={"flex items-center gap-space-xs bg-primary hover:bg-primary-container text-on-primary px-space-lg py-3 rounded-lg font-label-lg text-label-lg shadow-md hover:shadow-lg transition-all group"} href={"/catalogo"}>
  <span className={"material-symbols-outlined text-[20px]"}>search</span>
  <span>Encontrar Materiais em Coxim</span>
  <span className={"material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform"}>arrow_forward</span>
</Link>

<Link className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary hover:bg-surface-container-high px-space-md py-3 rounded-lg font-label-lg text-label-lg shadow-sm transition-all"} href={"/anunciar"}>
<span className={"material-symbols-outlined text-[20px]"}>add_circle</span>
<span>Anunciar Materiais Gratuitamente</span>
</Link>
</div>

<div className={"flex flex-wrap items-center gap-space-md pt-space-xs text-on-surface-variant"}>
<div className={"flex items-center gap-1 font-label-sm text-label-sm"}>
<span className={"material-symbols-outlined text-primary text-[18px]"}>verified</span>
<span>Anúncios gratuitos</span>
</div>
<div className={"flex items-center gap-1 font-label-sm text-label-sm"}>
<span className={"material-symbols-outlined text-secondary text-[18px]"}>handshake</span>
<span>Negociação direta WhatsApp</span>
</div>
<div className={"flex items-center gap-1 font-label-sm text-label-sm"}>
<span className={"material-symbols-outlined text-tertiary-container text-[18px]"}>eco</span>
<span>Preserva o Pantanal</span>
</div>
</div>
</div>

<div className={"lg:col-span-5 relative"}>
<div className={"relative w-full rounded-2xl overflow-hidden shadow-xl bg-surface-container-low p-2"}>
<img className={"w-full h-80 lg:h-96 object-cover rounded-xl shadow-inner"} data-alt={"High quality photography of neatly organized stacks of circular construction materials, recycled clean red bricks, natural ceramic roof tiles, and timber pallets under soft natural golden sunlight in an organized open-air yard in Coxim Mato Grosso do Sul, showing sustainable clean architectural stock."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCuEci6k1MzKQUnxYhJ-36ijXqn2REIRomHQpxquY4hoTxWMTDiS2Bgt8hxeIHWudbSnXsbVXU9-I5027mf4Hj5cm3kE0dzy9n62RlCpUL57RDhpNhRlajTDhyw8EJ-4hOZkMMt738yoUJK8CxP9qR6sicOpuYqH5pFU5Hv-PpYQP9k_2Hcqo-GsiNrtBBhIpE4qgieVRVMK5XrsFQgt8mLnQVEp1ikh_msnR4tPgM"} alt={"High quality photography of neatly organized stacks of circular construction materials, recycled clean red bricks, natural ceramic roof tiles, and timber pallets under soft natural golden sunlight in an organized open-air yard in Coxim Mato Grosso do Sul, showing sustainable clean architectural stock."} />

<div className={"absolute bottom-6 left-6 right-6 bg-surface-container-lowest/95 backdrop-blur-md p-space-sm rounded-xl shadow-lg flex items-center justify-between"}>
<div className={"flex items-center gap-space-xs"}>
<div className={"w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed"}>
<span className={"material-symbols-outlined text-[22px]"}>recycling</span>
</div>
<div className={"flex flex-col"}>
<span className={"font-label-md text-label-md text-on-surface font-bold leading-tight"}>Exemplo de retirada (simulado)</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>800 Tijolos ecológicos no Flávio Garcia</span>
</div>
</div>
<span className={"font-label-sm text-label-sm bg-primary/10 text-primary font-bold px-2 py-1 rounded-md"}>Exemplo</span>
</div>
</div>

<div className={"absolute -top-4 -right-4 bg-surface-container-lowest shadow-lg rounded-xl p-space-sm hidden sm:flex items-center gap-space-xs"}>
<span className={"material-symbols-outlined text-secondary text-[24px]"}>savings</span>
<div className={"flex flex-col"}>
<span className={"font-headline-sm text-headline-sm text-on-surface leading-none font-bold"}>60%</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>economia ilustrativa</span>
</div>
</div>
</div>
</div>

<div className={"mt-space-lg bg-surface-container-lowest rounded-2xl shadow-xl p-space-md sm:p-space-lg"}>
<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"><div><h2 className="font-bold text-primary">Encontre materiais disponíveis</h2><p className="text-sm text-on-surface-variant">Pesquise por material, bairro e modalidade no catálogo.</p></div><Link href="/catalogo" className="bg-primary text-on-primary px-4 py-3 rounded-lg font-semibold">Buscar no catálogo</Link></div>
</div>
</div>
</section>

<section className={"w-full bg-surface-container-low py-space-xl"}>
<div className={"max-w-[1280px] mx-auto px-gutter"}>
<div className={"relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary-container text-on-primary p-space-lg sm:p-space-xl shadow-xl"}>

<div className={"absolute -right-16 -top-16 w-72 h-72 bg-tertiary-fixed/20 rounded-full blur-3xl pointer-events-none"}></div>
<div className={"grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center relative z-10"}>
<div className={"lg:col-span-7 flex flex-col gap-space-sm"}>
<div className={"inline-flex items-center gap-space-xs bg-on-primary/15 backdrop-blur-md px-3 py-1 rounded-full w-fit"}>
<span className={"material-symbols-outlined text-primary-fixed text-[18px]"}>psychology</span>
<span className={"font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider font-bold"}>Tecnologia Verde do Pantanal</span>
</div>
<h2 className={"font-headline-lg text-headline-lg text-on-primary font-bold tracking-tight"}>
              Identificação Inteligente por Foto (IA)
            </h2>
<p className={"font-body-md text-body-md text-on-primary-container max-w-xl"}>
              Envie uma foto e receba sugestões de título, descrição e categoria. Revise as informações antes de publicar. A IA não certifica a segurança do material.
            </p>
<div className={"flex flex-wrap items-center gap-space-md pt-space-xs"}>
<div className={"flex items-center gap-2"}>
<span className={"material-symbols-outlined text-primary-fixed text-[20px]"}>visibility</span>
<span className={"font-label-sm text-label-sm text-on-primary"}>Características visíveis</span>
</div>
<div className={"flex items-center gap-2"}>
<span className={"material-symbols-outlined text-primary-fixed text-[20px]"}>category</span>
<span className={"font-label-sm text-label-sm text-on-primary"}>Sugestão de categoria</span>
</div>
<div className={"flex items-center gap-2"}>
<span className={"material-symbols-outlined text-primary-fixed text-[20px]"}>recycling</span>
<span className={"font-label-sm text-label-sm text-on-primary"}>Possibilidades de reaproveitamento</span>
</div>
</div>
</div>

<div className={"lg:col-span-5"}>
<div className={"bg-surface-container-lowest/10 backdrop-blur-md rounded-xl p-space-md flex flex-col items-center justify-center text-center group cursor-pointer transition-all hover:bg-surface-container-lowest/15"}>
<div className={"w-16 h-16 rounded-full bg-primary-fixed/20 flex items-center justify-center mb-space-sm group-hover:scale-105 transition-transform"}>
<span className={"material-symbols-outlined text-primary-fixed text-[32px]"}>photo_camera</span>
</div>
<span className={"font-title-md text-title-md text-on-primary font-bold"}>Identifique uma sobra de obra</span>
<span className={"font-body-md text-body-md text-on-primary-container mt-1"}>Abra a ferramenta e selecione uma fotografia</span>
<Link className={"mt-space-md flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-md py-2.5 rounded-lg font-label-lg text-label-lg shadow-md hover:bg-surface-bright transition-all"} href="/identificar">
<span className={"material-symbols-outlined text-[18px]"}>smart_toy</span>
<span>Experimentar demonstração beta da IA</span>
</Link>
</div>
</div>
</div>
</div>
</div>
</section>

<section className={"w-full py-space-xl bg-surface"}>
<div className={"max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-lg"}>

<div className={"flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm"}>
<div className={"flex flex-col gap-1"}>
<span className={"font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider"}>Demanda e Oferta Regional</span>
<h2 className={"font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight"}>Categorias de materiais em Coxim</h2>
</div>
<Link className={"flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container font-semibold"} href={"/catalogo"}>
<span>Ver categorias no catálogo</span>
<span className={"material-symbols-outlined text-[18px]"}>arrow_forward</span>
</Link>
</div>

<div className={"grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-space-sm"}>

<Link className={"group bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-space-xs"} href={"/catalogo"}>
<div className={"w-14 h-14 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform"}>
<span className={"material-symbols-outlined text-[28px]"}>handyman</span>
</div>
<span className={"font-title-md text-title-md text-on-surface font-bold mt-1"}>Tijolos &amp; Blocos</span>
<span className={"font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold"}>34 lotes (exemplo)</span>
</Link>

<Link className={"group bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-space-xs"} href={"/catalogo"}>
<div className={"w-14 h-14 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform"}>
<span className={"material-symbols-outlined text-[28px]"}>roofing</span>
</div>
<span className={"font-title-md text-title-md text-on-surface font-bold mt-1"}>Telhas &amp; Coberturas</span>
<span className={"font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold"}>19 lotes (exemplo)</span>
</Link>

<Link className={"group bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-space-xs"} href={"/catalogo"}>
<div className={"w-14 h-14 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform"}>
<span className={"material-symbols-outlined text-[28px]"}>forest</span>
</div>
<span className={"font-title-md text-title-md text-on-surface font-bold mt-1"}>Madeiras &amp; Vigas</span>
<span className={"font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold"}>12 lotes (exemplo)</span>
</Link>

<Link className={"group bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-space-xs"} href={"/catalogo"}>
<div className={"w-14 h-14 rounded-full bg-primary-fixed/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform"}>
<span className={"material-symbols-outlined text-[28px]"}>grid_view</span>
</div>
<span className={"font-title-md text-title-md text-on-surface font-bold mt-1"}>Pisos &amp; Revestimentos</span>
<span className={"font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold"}>28 lotes (exemplo)</span>
</Link>

<Link className={"group bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-space-xs"} href={"/catalogo"}>
<div className={"w-14 h-14 rounded-full bg-primary-fixed/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform"}>
<span className={"material-symbols-outlined text-[28px]"}>door_front</span>
</div>
<span className={"font-title-md text-title-md text-on-surface font-bold mt-1"}>Portas &amp; Janelas</span>
<span className={"font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold"}>15 lotes (exemplo)</span>
</Link>

<Link className={"group bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-space-xs"} href={"/catalogo"}>
<div className={"w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface group-hover:scale-110 transition-transform"}>
<span className={"material-symbols-outlined text-[28px]"}>plumbing</span>
</div>
<span className={"font-title-md text-title-md text-on-surface font-bold mt-1"}>Outros Materiais</span>
<span className={"font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold"}>22 lotes (exemplo)</span>
</Link>
</div>
</div>
</section>

<section className={"w-full py-space-xl bg-surface-container-low/50"} id={"catalogo"}>
<div className={"max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-lg"}>

<div className={"flex flex-col md:flex-row md:items-end justify-between gap-space-md"}>
<div className={"flex flex-col gap-1"}>
<span className={"font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider"}>Negociação Direta · Coxim</span>
<h2 className={"font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight"}>Exemplos de oportunidades em Coxim - MS</h2>
<p className={"font-body-md text-body-md text-on-surface-variant"}>Anúncios fictícios para demonstrar a plataforma. Consulte o catálogo para ver os anúncios cadastrados.</p>
</div>

<Link href="/catalogo" className="text-primary font-semibold underline">Ver catálogo e filtros</Link>
</div>

<div className={"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md"}>

<div className={"bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"}>
<div className={"relative h-48 w-full overflow-hidden"}>
<img className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"} data-alt={"Stockpile of neat pressed ecological soil-cement interlocking bricks arranged in square stacks outdoors on a construction ground in Coxim MS, clean surplus materials under bright sunny skies."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuAZQBP2gBPZpDTQLaemK1Mr8DntyWQm_KST_OvKR2wxVlHZfmBX8piU6UEMW3DIFK5AowHyUsP3VGhJ6eQDUYGO9eFAJTEWOJOlfZco69QQy7Xi0mN1B50R4Ew_97fdxr5E0ne6e695rBnCHpzCzxAHp5S13BHgJPN006Z0fkTA76NqoFaAk1U82TTh-s96cri2KpDsNqpCItTORcotOBkya4ribQf1oxWh8aG2AKE"} alt={"Stockpile of neat pressed ecological soil-cement interlocking bricks arranged in square stacks outdoors on a construction ground in Coxim MS, clean surplus materials under bright sunny skies."} />
<span className={"absolute top-3 left-3 bg-secondary text-on-secondary font-label-sm text-label-sm font-bold px-2.5 py-1 rounded-full shadow-sm"}>
              Preço de desapego (-60%)
            </span>
<span className={"absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold px-2 py-0.5 rounded-md flex items-center gap-1"}>
<span className={"material-symbols-outlined text-[14px] text-primary"}>location_on</span>
              Flávio Garcia
            </span>
</div>
<div className={"p-space-md flex flex-col flex-1 justify-between gap-space-sm"}>
<div>
<div className={"flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-1"}>
<span>Alvenaria ecológica</span>
<span className={"text-primary font-bold"}>1.6 Ton salvas</span>
</div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold group-hover:text-primary transition-colors"}>
                Lote de 800 Tijolos Ecológicos Prensados
              </h3>
<p className={"font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2"}>
                Sobra limpa de construção de muro ecológico. Tijolo modular tipo solo-cimento sem queima.
              </p>
</div>
<div className={"pt-space-xs flex flex-col gap-space-xs"}>
<div className={"flex items-baseline justify-between"}>
<div>
<span className={"font-label-sm text-label-sm text-outline line-through"}>R$ 1.100</span>
<span className={"font-headline-sm text-headline-sm text-secondary font-bold ml-1"}>R$ 440</span>
</div>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>Lote completo</span>
</div>
<span className={"w-full mt-1 flex items-center justify-center gap-1.5 bg-primary-container hover:bg-primary text-on-primary py-2 rounded-lg font-label-lg text-label-lg transition-colors shadow-sm"} title={"Contato indisponível nesta demonstração"} aria-disabled={"true"}>
<span className={"material-symbols-outlined text-[18px]"}>chat</span>
<span>Chamar anunciante</span>
</span>
</div>
</div>
</div>

<div className={"bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"}>
<div className={"relative h-48 w-full overflow-hidden"}>
<img className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"} data-alt={"Sealed industrial cardboard boxes of beige polished porcelain floor tiles stored indoors safely against a wall in a house renovation in Senhor Divino district Coxim."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCPQS9vE15et3YTAEASSZ1LfCyELxN3Ukwuo-dxsxiwPBUICO1KtEqkIXjmqiREprqZ25HGPoxN0A8eyr2xN7KZK-Ygj6KeiNTMxYxCAM7RIppZO2uZGV_g5HS9Glnpw60kGPFRfTWx_KjiskF_ZOJoU-cIMLv91npvUeok7vHfWazx-rd_dJgC4VZORRVRvYZaz5LXnePqnzcn4XND8qqNFwy_sP4vyHzxVkWvP6w"} alt={"Sealed industrial cardboard boxes of beige polished porcelain floor tiles stored indoors safely against a wall in a house renovation in Senhor Divino district Coxim."} />
<span className={"absolute top-3 left-3 bg-secondary text-on-secondary font-label-sm text-label-sm font-bold px-2.5 py-1 rounded-full shadow-sm"}>
              Sobra Extra (-50%)
            </span>
<span className={"absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold px-2 py-0.5 rounded-md flex items-center gap-1"}>
<span className={"material-symbols-outlined text-[14px] text-primary"}>location_on</span>
              Senhor Divino
            </span>
</div>
<div className={"p-space-md flex flex-col flex-1 justify-between gap-space-sm"}>
<div>
<div className={"flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-1"}>
<span>Pisos e Revestimentos</span>
<span className={"text-primary font-bold"}>45 m² intactos</span>
</div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold group-hover:text-primary transition-colors"}>
                45m² Porcelanato Esmaltado Bege Extra
              </h3>
<p className={"font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2"}>
                Caixas lacradas 70x70cm acabamento acetinado. Comprado a mais em reforma comercial.
              </p>
</div>
<div className={"pt-space-xs flex flex-col gap-space-xs"}>
<div className={"flex items-baseline justify-between"}>
<div>
<span className={"font-label-sm text-label-sm text-outline line-through"}>R$ 3.800</span>
<span className={"font-headline-sm text-headline-sm text-secondary font-bold ml-1"}>R$ 1.900</span>
</div>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>R$ 42,20/m²</span>
</div>
<span className={"w-full mt-1 flex items-center justify-center gap-1.5 bg-primary-container hover:bg-primary text-on-primary py-2 rounded-lg font-label-lg text-label-lg transition-colors shadow-sm"} title={"Contato indisponível nesta demonstração"} aria-disabled={"true"}>
<span className={"material-symbols-outlined text-[18px]"}>chat</span>
<span>Chamar anunciante</span>
</span>
</div>
</div>
</div>

<div className={"bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"}>
<div className={"relative h-48 w-full overflow-hidden"}>
<img className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"} data-alt={"Two beautiful salvaged antique solid demolition hardwood doors with dark grain and sturdy frames leaning in a workshop courtyard in Piracema Coxim."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuCGImes0_gXogZ_cNxwPeNaHgn0EIXnsvscPTCJnXOBV-8XodQRl414DDzlBEcKZqlIarB7LW5WqqGM5sFusTxdxx6uH2qTGUJwSenxywgtPucAFt3qvZz_01DJ96C47j_Z6ke1l7mESwNj4Z0kTQNtvl700msxv_KeIcYjDmdYG17YbLD61QBcVO3uY71wcQTQxiGVusiIskDB2qIvFTceGbAqkJsgHaaXjUfHtXM"} alt={"Two beautiful salvaged antique solid demolition hardwood doors with dark grain and sturdy frames leaning in a workshop courtyard in Piracema Coxim."} />
<span className={"absolute top-3 left-3 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold px-2.5 py-1 rounded-full shadow-sm"}>
              Troca por cimento
            </span>
<span className={"absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold px-2 py-0.5 rounded-md flex items-center gap-1"}>
<span className={"material-symbols-outlined text-[14px] text-primary"}>location_on</span>
              Piracema
            </span>
</div>
<div className={"p-space-md flex flex-col flex-1 justify-between gap-space-sm"}>
<div>
<div className={"flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-1"}>
<span>Esquadrias e Reuso</span>
<span className={"text-primary font-bold"}>Madeira nobre</span>
</div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold group-hover:text-primary transition-colors"}>
                2 Portas de Madeira Maciça com Batente
              </h3>
<p className={"font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2"}>
                Medidas 2,10 x 0,80m. Aceita troca por 12 sacos de cimento CP-II ou areia lavada.
              </p>
</div>
<div className={"pt-space-xs flex flex-col gap-space-xs"}>
<div className={"flex items-baseline justify-between"}>
<div>
<span className={"font-headline-sm text-headline-sm text-on-surface font-bold"}>Troca Direta</span>
</div>
<span className={"font-label-sm text-label-sm text-primary font-semibold"}>Sem dinheiro envolvido</span>
</div>
<span className={"w-full mt-1 flex items-center justify-center gap-1.5 bg-primary-container hover:bg-primary text-on-primary py-2 rounded-lg font-label-lg text-label-lg transition-colors shadow-sm"} title={"Contato indisponível nesta demonstração"} aria-disabled={"true"}>
<span className={"material-symbols-outlined text-[18px]"}>chat</span>
<span>Chamar anunciante</span>
</span>
</div>
</div>
</div>

<div className={"bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"}>
<div className={"relative h-48 w-full overflow-hidden"}>
<img className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"} data-alt={"Neat pallet stack of terracotta colonial clay roofing tiles preserved outdoors ready for reuse in Centro Coxim Mato Grosso do Sul under clear daylight."} src={"https://lh3.googleusercontent.com/aida-public/AB6AXuDibrWO8MQPqVppTCwfrNta_Bq0BWw042ZGTW0KCppLjt096IjN92VfOxccfnNoQimcozz2LDAbgkIfLFgz3mn27Ga7cNiIH9Zs4MnMUy97jK1kutWRyJexQ5Pyq6_zj6-16KJyo3y_c-GxgzE4eY3mpUCy3nebTV6W_xTEVChn0aMYJYpdL6l4mUjuax8D_YX1k8fJyUbhHBvEIdtUrF4DCLwlwClxkvb0GuzkfIQ"} alt={"Neat pallet stack of terracotta colonial clay roofing tiles preserved outdoors ready for reuse in Centro Coxim Mato Grosso do Sul under clear daylight."} />
<span className={"absolute top-3 left-3 bg-tertiary-container text-on-tertiary font-label-sm text-label-sm font-bold px-2.5 py-1 rounded-full shadow-sm"}>
              Doação Gratuita
            </span>
<span className={"absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold px-2 py-0.5 rounded-md flex items-center gap-1"}>
<span className={"material-symbols-outlined text-[14px] text-primary"}>location_on</span>
              Centro de Coxim
            </span>
</div>
<div className={"p-space-md flex flex-col flex-1 justify-between gap-space-sm"}>
<div>
<div className={"flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm mb-1"}>
<span>Telhados e Coberturas</span>
<span className={"text-tertiary font-bold"}>100% Grátis</span>
</div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold group-hover:text-primary transition-colors"}>
                120 Telhas Coloniais Cerâmicas - DOAÇÃO
              </h3>
<p className={"font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2"}>
                Telhas inteiras retiradas de ampliação residencial. Retirada por conta de quem buscar no Centro.
              </p>
</div>
<div className={"pt-space-xs flex flex-col gap-space-xs"}>
<div className={"flex items-baseline justify-between"}>
<div>
<span className={"font-headline-sm text-headline-sm text-tertiary font-bold"}>R$ 0,00</span>
</div>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>Retirar no local</span>
</div>
<span className={"w-full mt-1 flex items-center justify-center gap-1.5 bg-tertiary-container hover:bg-tertiary text-on-tertiary py-2 rounded-lg font-label-lg text-label-lg transition-colors shadow-sm"} title={"Contato indisponível nesta demonstração"} aria-disabled={"true"}>
<span className={"material-symbols-outlined text-[18px]"}>volunteer_activism</span>
<span>Solicitar Doação</span>
</span>
</div>
</div>
</div>
</div>
</div>
</section>

<section className={"w-full py-space-xl bg-surface"}>
<div className={"max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-lg"}>
<div className={"text-center max-w-2xl mx-auto flex flex-col gap-space-xs"}>
<span className={"font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider"}>Simplicidade Circular</span>
<h2 className={"font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight"}>Como funciona para Pessoas e Empresas</h2>
<p className={"font-body-md text-body-md text-on-surface-variant"}>Sem burocracia, taxas ocultas ou complicação. Feito para pedreiros, mestres de obras, arquitetos e moradores de Coxim.</p>
</div>

<div className={"grid grid-cols-1 md:grid-cols-3 gap-space-lg relative mt-space-md"}>

<div className={"bg-surface-container-low rounded-2xl p-space-lg flex flex-col gap-space-sm relative group hover:bg-surface-container transition-all"}>
<div className={"w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-md"}>
            1
          </div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold"}>Anuncie a sobra da sua obra</h3>
<p className={"font-body-md text-body-md text-on-surface-variant"}>
            Tire 2 fotos com o celular, selecione o bairro em Coxim e escolha se quer vender com desconto, trocar ou doar para desocupar espaço.
          </p>
<div className={"mt-auto pt-space-xs flex items-center gap-1 text-primary font-label-sm text-label-sm font-semibold"}>
<span className={"material-symbols-outlined text-[18px]"}>add_a_photo</span>
<span>Leva menos de 2 minutos</span>
</div>
</div>

<div className={"bg-surface-container-low rounded-2xl p-space-lg flex flex-col gap-space-sm relative group hover:bg-surface-container transition-all"}>
<div className={"w-12 h-12 rounded-xl bg-secondary text-on-secondary flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-md"}>
            2
          </div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold"}>Combine direto no WhatsApp</h3>
<p className={"font-body-md text-body-md text-on-surface-variant"}>
            Os interessados conversam diretamente com você no WhatsApp. Combinem o valor, modalidade e horário mais conveniente para retirada.
          </p>
<div className={"mt-auto pt-space-xs flex items-center gap-1 text-secondary font-label-sm text-label-sm font-semibold"}>
<span className={"material-symbols-outlined text-[18px]"}>chat</span>
<span>Sem intermediários ou taxas</span>
</div>
</div>

<div className={"bg-surface-container-low rounded-2xl p-space-lg flex flex-col gap-space-sm relative group hover:bg-surface-container transition-all"}>
<div className={"w-12 h-12 rounded-xl bg-tertiary-container text-on-tertiary flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-md"}>
            3
          </div>
<h3 className={"font-title-md text-title-md text-on-surface font-bold"}>Retire e evite entulho no aterro</h3>
<p className={"font-body-md text-body-md text-on-surface-variant"}>
            O material ganha vida nova em outra construção local. Menos caçambas alugadas, economia para quem constrói e proteção ao Taquari.
          </p>
<div className={"mt-auto pt-space-xs flex items-center gap-1 text-primary font-label-sm text-label-sm font-semibold"}>
<span className={"material-symbols-outlined text-[18px]"}>nature_people</span>
<span>Impacto ecológico rastreado</span>
</div>
</div>
</div>

<div className={"bg-surface-container-high rounded-xl p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm mt-space-sm"} id={"anunciar"}>
<div className={"flex items-center gap-space-sm"}>
<span className={"material-symbols-outlined text-primary text-[32px]"}>assignment_turned_in</span>
<div>
<span className={"font-title-md text-title-md text-on-surface font-bold block"}>Tem materiais parados na sua reforma agora?</span>
<span className={"font-body-md text-body-md text-on-surface-variant"}>Libere espaço no seu canteiro e recupere parte do investimento.</span>
</div>
</div>
<Link className={"bg-primary hover:bg-primary-container text-on-primary px-space-lg py-2.5 rounded-lg font-label-lg text-label-lg shadow-sm whitespace-nowrap transition-colors"} href={"/anunciar"}>
          Cadastrar Sobra Agora
        </Link>
</div>
</div>
</section>

<section className={"w-full py-space-xl bg-gradient-to-b from-surface to-surface-container-low"}>
<div className={"max-w-[1280px] mx-auto px-gutter"}>
<div className={"bg-surface-container-lowest rounded-2xl shadow-xl p-space-lg sm:p-space-xl flex flex-col gap-space-lg"}>
<div className={"flex flex-col lg:flex-row lg:items-center justify-between gap-space-md"}>
<div className={"flex flex-col gap-1 max-w-xl"}>
<div className={"inline-flex items-center gap-1 text-primary font-label-sm text-label-sm font-bold uppercase tracking-wider"}>
<span className={"material-symbols-outlined text-[16px]"}>monitoring</span>
<span>Indicadores demonstrativos</span>
</div>
<h2 className={"font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight"}>
              Exemplo de impacto coletivo em Coxim
            </h2>
<p className={"font-body-md text-body-md text-on-surface-variant"}>
              Os números abaixo são fictícios e ilustram uma possibilidade de impacto, não resultados medidos. Consulte o painel para os registros da plataforma.
            </p>
</div>
<Link className={"flex items-center gap-space-xs bg-surface-container-low hover:bg-surface-container-high text-primary px-space-md py-2.5 rounded-lg font-label-lg text-label-lg font-semibold transition-colors shrink-0"} data-path={"painel-de-impacto"} href={"/impacto"}>
<span>Acessar Painel de Impacto Completo</span>
<span className={"material-symbols-outlined text-[18px]"}>arrow_forward</span>
</Link>
</div>

<div className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md items-center"}>

<div className={"bg-surface-container-low p-space-md rounded-xl flex flex-col gap-1"}>
<div className={"flex items-center justify-between"}>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-semibold"}>Resíduos Desviados</span>
<span className={"material-symbols-outlined text-primary text-[24px]"}>delete_sweep</span>
</div>
<span className={"font-display-lg text-[36px] text-primary font-extrabold leading-tight"}>14.8 <span className={"font-headline-sm text-headline-sm"}>ton</span></span>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>Quantidade hipotética de materiais</span>
</div>

<div className={"bg-surface-container-low p-space-md rounded-xl flex flex-col gap-1"}>
<div className={"flex items-center justify-between"}>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-semibold"}>Economia Comunitária</span>
<span className={"material-symbols-outlined text-secondary text-[24px]"}>payments</span>
</div>
<span className={"font-display-lg text-[36px] text-secondary font-extrabold leading-tight"}>R$ 42.500</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>Economia hipotética</span>
</div>

<div className={"bg-surface-container-low p-space-md rounded-xl flex flex-col gap-1"}>
<div className={"flex items-center justify-between"}>
<span className={"font-label-sm text-label-sm text-on-surface-variant font-semibold"}>Árvores (exemplo fictício)</span>
<span className={"material-symbols-outlined text-tertiary text-[24px]"}>park</span>
</div>
<span className={"font-display-lg text-[36px] text-tertiary font-extrabold leading-tight"}>182 <span className={"font-headline-sm text-headline-sm"}>unid.</span></span>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>Exemplo fictício, sem cálculo validado</span>
</div>

<div className={"bg-primary/5 p-space-md rounded-xl flex items-center gap-space-sm"}>
<div className={"relative w-20 h-20 shrink-0"}>
<svg className={"w-full h-full rotate-[-90deg]"} viewBox={"0 0 36 36"}>
<path className={"text-surface-container"} d={"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.5"}></path>
<path className={"text-primary"} d={"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"} fill={"none"} stroke={"currentColor"} strokeDasharray={"74, 100"} strokeLinecap={"round"} strokeWidth={"3.5"}></path>
</svg>
<div className={"absolute inset-0 flex items-center justify-center flex-col"}>
<span className={"font-title-md text-title-md text-primary font-bold leading-none"}>74%</span>
</div>
</div>
<div className={"flex flex-col"}>
<span className={"font-label-md text-label-md text-on-surface font-bold leading-snug"}>Meta circular ilustrativa</span>
<span className={"font-label-sm text-label-sm text-on-surface-variant"}>14.8 de 20 toneladas estimadas para o 1º semestre</span>
</div>
</div>
</div>
</div>
</div>
</section>
</div></main><footer className={"w-full bg-surface-container-low mt-space-xl"}><div className={"max-w-[1280px] mx-auto px-gutter py-space-xl"}><div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-lg"}><div className={"lg:col-span-2 flex flex-col gap-space-sm"}><div className={"flex items-center gap-space-sm"}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
  <span className="material-symbols-outlined text-[28px]">
    recycling
  </span>
</div><span className={"font-headline-sm text-headline-sm text-primary font-bold"}>Obra Circular</span></div><p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>Pioneirismo em economia circular para a construção civil de Coxim e Bacia do Alto Taquari. Transformando sobras construtivas em novas oportunidades econômicas e preservando os recursos naturais pantaneiros.</p><div className={"flex items-center gap-space-xs bg-surface-container px-space-sm py-1.5 rounded-lg w-fit mt-space-xs"}><span className={"material-symbols-outlined text-primary text-[18px]"}>verified_user</span><span className={"font-label-sm text-label-sm text-on-surface font-semibold"}>Proposta de economia circular local</span></div></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>Categorias em Destaque</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Tijolos &amp; Alvenaria</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Telhas &amp; Coberturas</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Madeiras de Reuso</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Pisos &amp; Revestimentos</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Portas &amp; Esquadrias</span></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>Plataforma</span><ul className={"flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant"}><li><Link className={"hover:text-primary transition-colors"} href={"/catalogo"}>Catálogo de Materiais</Link></li><li><Link className={"hover:text-primary transition-colors"} href={"/impacto"}>Painel de Impacto</Link></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Regulamentação de Descarte</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Termos de Doação e Venda</span></li><li><span className={"hover:text-primary transition-colors"} aria-disabled="true">Guia do Construtor Consciente</span></li></ul></div><div className={"flex flex-col gap-space-sm"}><span className={"font-label-lg text-label-lg text-on-surface font-bold"}>Central de Apoio</span><p className={"font-body-md text-body-md text-on-surface-variant"}>Dúvidas sobre coleta, triagem ou anúncio de lotes em Coxim, MS:</p><span className={"flex items-center gap-space-xs bg-surface-container-lowest text-primary px-space-sm py-2 rounded-lg font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.04)]"} title={"Contato indisponível nesta demonstração"} aria-disabled={"true"}><span className={"material-symbols-outlined text-[20px]"}>chat</span><span>Contato a configurar</span></span><span className={"font-label-sm text-label-sm text-outline"}>Canal ainda não disponível</span></div></div><div className={"pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm"}><p>© 2026 Obra Circular · Coxim / Mato Grosso do Sul. Todos os direitos reservados.</p><div className={"flex items-center gap-space-md"}><span className={"hover:text-primary transition-colors"} aria-disabled="true">Privacidade</span><span className={"hover:text-primary transition-colors"} aria-disabled="true">Termos de Uso</span><span className={"hover:text-primary transition-colors"} aria-disabled="true">Segurança Ambiental</span></div></div></div></footer>
    </div>
  );
}
