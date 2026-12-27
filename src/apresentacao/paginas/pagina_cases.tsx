import { CabecalhoSecao, CartoesCases, ChamadaFinal } from "@/apresentacao/componentes/aero/blocos";
import { Seo } from "@/apresentacao/componentes/seo";

const PaginaCases = () => (
  <>
    <Seo
      titulo="Cases | AERO"
      descricao="AERO Visão: demonstração de segurança por câmera com IA. Problema, solução e resultado, com vídeo."
      caminho="/cases"
    />
    <section className="section-padding pt-32 md:pt-40">
      <div className="container-narrow">
        <CabecalhoSecao
          nivel="h1"
          rotulo="Cases"
          titulo="Problema, solução e resultado"
          texto="Projetos com demonstração prática, com o estágio de cada um indicado."
        />
        <CartoesCases />
      </div>
    </section>
    <ChamadaFinal />
  </>
);

export default PaginaCases;
