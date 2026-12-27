import { buttonVariants } from "@/compartilhado/interface/botao";

/** Aparece se uma página falhar ao carregar (ex.: aba aberta antes de uma nova publicação) */
const PaginaErro = () => (
  <section className="flex min-h-screen items-center justify-center px-6">
    <div className="text-center">
      <h1 className="heading-lg mb-4">Não foi possível carregar a página</h1>
      <p className="body-lg mb-8">Recarregue para abrir a versão mais recente do site.</p>
      <button type="button" onClick={() => window.location.reload()} className={buttonVariants({ size: "lg", className: "rounded-full" })}>
        Recarregar
      </button>
    </div>
  </section>
);

export default PaginaErro;
