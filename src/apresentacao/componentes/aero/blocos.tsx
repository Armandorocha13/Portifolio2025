import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Instagram, MessageCircle } from "lucide-react";

import { buttonVariants } from "@/compartilhado/interface/botao";
import { cn } from "@/compartilhado/biblioteca/utilitarios";
import { SERVICOS } from "@/conteudo/servicos";
import { CASES, FAQ, PROCESSO, type Case } from "@/conteudo/institucional";
import { linkInstagram, linkWhatsApp } from "@/conteudo/site";

/** Título de seção: rótulo em mono, título grande e texto de apoio */
export function CabecalhoSecao({
  rotulo,
  titulo,
  texto,
  nivel = "h2",
}: {
  rotulo: string;
  titulo: string;
  texto?: string;
  nivel?: "h1" | "h2";
}) {
  const Titulo = nivel;
  return (
    <div className="mb-12 max-w-3xl">
      <span className="mono mb-4 block">{rotulo}</span>
      <Titulo className={nivel === "h1" ? "heading-xl mb-6" : "heading-lg mb-4"}>{titulo}</Titulo>
      {texto && <p className="body-lg">{texto}</p>}
    </div>
  );
}

export function CartoesServicos() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {SERVICOS.map((servico) => (
        <Link
          key={servico.slug}
          to={`/servicos/${servico.slug}`}
          className="group flex flex-col rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-foreground/40"
        >
          <span className="mono mb-3 text-xs">{servico.nome}</span>
          <h3 className="heading-md mb-3">{servico.chamada}</h3>
          <p className="body-md mb-6">{servico.resumo}</p>
          <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium">
            Ver detalhes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ListaProcesso() {
  return (
    <ol className="grid gap-6 md:grid-cols-4">
      {PROCESSO.map((etapa, i) => (
        <li key={etapa.nome} className="rounded-2xl border border-border p-6">
          <span className="mono mb-4 block text-xs">0{i + 1}</span>
          <h3 className="heading-md mb-2">{etapa.nome}</h3>
          <p className="body-md">{etapa.texto}</p>
        </li>
      ))}
    </ol>
  );
}

function CartaoCase({ item }: { item: Case }) {
  return (
    <article aria-label={item.titulo} className="overflow-hidden rounded-3xl border border-border bg-card/60">
      <div className="p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="mono text-xs">{item.servico}</span>
        </div>
      </div>

      {item.video && (
        <video
          src={item.video.src}
          poster={item.video.capa}
          controls
          playsInline
          preload="none"
          aria-label={item.video.descricao}
          className="aspect-video w-full border-y border-border bg-black"
        />
      )}
      {item.imagem && (
        <img
          src={item.imagem.src}
          alt={item.imagem.alt}
          width={1264}
          height={711}
          loading="lazy"
          className="aspect-video w-full border-y border-border object-cover"
        />
      )}

      <div className="p-6 md:p-10">
        <dl className="grid gap-8 md:grid-cols-3">
          {item.etapas.map((etapa) => (
            <div key={etapa.rotulo} className="border-t border-border pt-4">
              <dt className="mono mb-2 text-xs">{etapa.rotulo}</dt>
              <dd className="text-base leading-relaxed text-foreground">{etapa.texto}</dd>
            </div>
          ))}
        </dl>

        {item.cenas && (
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {item.cenas.map((cena) => (
            <li key={cena.nome}>
              <a href={cena.imagem} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar foto: ${cena.nome}`}>
                <img
                  src={cena.imagem}
                  alt={cena.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="aspect-video w-full rounded-xl border border-border object-cover transition-opacity hover:opacity-80"
                />
              </a>
              <span className="mono mt-2 block text-xs">{cena.nome}</span>
            </li>
          ))}
        </ul>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-3 border-t border-border pt-6">
          {item.demo && (
            <a
              href={item.demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-auto gap-2 whitespace-normal rounded-full px-6 py-3 text-center"
              )}
            >
              {item.demo.texto}
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
          <a
            href={linkWhatsApp(item.chamada.mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "h-auto gap-2 whitespace-normal rounded-full px-6 py-3 text-center")}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {item.chamada.texto}
          </a>
        </div>
      </div>
    </article>
  );
}

export function CartoesCases() {
  return (
    <div className="grid gap-6">
      {CASES.map((item) => (
        <CartaoCase key={item.slug} item={item} />
      ))}
    </div>
  );
}

export function ListaFaq() {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border">
      {FAQ.map((item) => (
        <details key={item.pergunta} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
            {item.pergunta}
            <span className="text-2xl text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="body-md mt-4">{item.resposta}</p>
        </details>
      ))}
    </div>
  );
}

/** Botões de contato direto: WhatsApp e Instagram */
export function BotoesContato({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ size: "lg", className: "gap-2 rounded-full" })}
      >
        <MessageCircle className="h-4 w-4" /> Chamar no WhatsApp
      </a>
      <a
        href={linkInstagram()}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ size: "lg", variant: "outline", className: "gap-2 rounded-full" })}
      >
        <Instagram className="h-4 w-4" /> @aero.code <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}

/** Faixa de fechamento das páginas, levando ao contato */
export function ChamadaFinal() {
  return (
    <section id="chamada" className="section-padding">
      <div className="container-narrow rounded-3xl border border-border bg-gradient-to-br from-card/70 to-background/30 p-8 md:p-14">
        <span className="mono mb-4 block">Vamos conversar</span>
        <h2 className="heading-lg mb-4">Qual tarefa da sua empresa deveria rodar sozinha?</h2>
        <p className="body-lg mb-8 max-w-2xl">
          Conte o que toma tempo da sua equipe. A gente entende o processo e volta com uma proposta de escopo, prazo e
          valor.
        </p>
        <BotoesContato />
      </div>
    </section>
  );
}
