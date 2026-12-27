import { CabecalhoSecao, CartoesCases, ChamadaFinal } from "@/apresentacao/componentes/aero/blocos";
import { Seo } from "@/apresentacao/componentes/seo";
import { CASES } from "@/conteudo/institucional";
import { SITE } from "@/conteudo/site";

const PaginaCases = () => (
  <>
    <Seo
      titulo="Cases: sites e visão computacional | AERO"
      descricao="Projetos da AERO: site para psicanalista clínica e demonstração de câmera com alerta de área de risco por visão computacional."
      caminho="/cases"
      imagem="/projetos/aero-visao-capa.webp"
      dados={{
        "@type": "VideoObject",
        name: "Demonstração da AERO Visão",
        description: CASES[0].video!.descricao,
        thumbnailUrl: SITE.url + CASES[0].video!.capa,
        contentUrl: SITE.url + CASES[0].video!.src,
        uploadDate: "2026-12-26T23:00:00-03:00",
        duration: "PT50S",
      }}
    />
    <section className="section-padding pt-32 md:pt-40">
      <div className="container-narrow">
        <CabecalhoSecao
          nivel="h1"
          rotulo="Cases"
          titulo="O que já construímos"
          texto="Projetos com demonstração prática."
        />
        <CartoesCases />
      </div>
    </section>
    <ChamadaFinal />
  </>
);

export default PaginaCases;
