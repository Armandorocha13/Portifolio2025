import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/compartilhado/biblioteca/utilitarios";
import { buttonVariants } from "@/compartilhado/interface/botao";

const passos = [
  "A câmera envia o vídeo",
  "O script em Python detecta pessoa, capacete e colete",
  "A área de risco é desenhada na tela",
  "O alerta é registrado com foto da ocorrência",
];

const cenarios = [
  {
    titulo: "Pedreira / britador",
    frase:
      "Pessoa detectada dentro da área de risco junto ao britador, com capacete e colete marcados no trabalhador ao lado.",
    imagem: "/projetos/alerta-pedreira.jpg",
    imagemAlt:
      "Pedreira com um trabalhador contornado em vermelho dentro da área de risco e outro com capacete e colete contornados em verde",
  },
  {
    titulo: "Galpão logístico",
    frase:
      "Pessoa na empilhadeira detectada na área de risco, com o colete do trabalhador ao fundo identificado.",
    imagem: "/projetos/alerta-galpao.jpg",
    imagemAlt:
      "Galpão com uma pessoa na empilhadeira contornada em vermelho junto à área de risco e um colete ao fundo contornado em verde",
  },
  {
    titulo: "Canteiro de obra",
    frase: "Capacetes e coletes marcados na equipe da ferragem e pessoa detectada na área de risco.",
    imagem: "/projetos/alerta-obra.jpg",
    imagemAlt:
      "Trabalhadores na ferragem com capacetes e coletes contornados em verde e a área de risco destacada em vermelho",
  },
];

const tags = ["Python", "OpenCV", "YOLOv8", "ONNX Runtime", "Visão Computacional"];

/**
 * Componente AERO Visão - Demonstração do MVP de segurança por câmera com visão computacional
 */
export const AeroVisaoSection = () => {
  const ref = useRef(null);
  const estaVisivel = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="aero-visao" className="section-padding" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={estaVisivel ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="mono mb-4 block">
            <span className="text-foreground">06.</span> AERO Visão
          </span>

          <h2 className="heading-lg mb-4">
            AERO <span className="text-muted-foreground">Visão</span>
          </h2>
          <p className="body-lg mb-12 max-w-2xl">
            Segurança por câmera com visão computacional para quem já tem câmera instalada
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={estaVisivel ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <video
            src="/projetos/aero-visao-demo.mp4"
            poster="/projetos/aero-visao.webp"
            controls
            playsInline
            preload="none"
            aria-label="Vídeo da demonstração da AERO Visão em pedreira, galpão logístico e canteiro de obra"
            className="aspect-video w-full rounded-2xl border border-white/20 bg-black"
          />

          <p className="body-md mt-8 max-w-3xl">
            Ter câmera instalada não significa que alguém está olhando a imagem na hora do risco. A proposta é
            que a câmera que a empresa já tem passe a avisar, com foto e horário, quando alguém entra sem EPI ou
            invade uma área de risco.
          </p>

          <h3 className="heading-md mb-6 mt-16">Como funciona</h3>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((passo, i) => (
              <li key={passo} className="rounded-2xl border border-white/20 bg-background/80 p-5">
                <span className="mono mb-3 block text-foreground">0{i + 1}</span>
                <p className="text-sm text-muted-foreground">{passo}</p>
              </li>
            ))}
          </ol>

          <h3 className="heading-md mb-6 mt-16">O que a demonstração mostra</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {cenarios.map((cenario) => (
              <article
                key={cenario.titulo}
                className="overflow-hidden rounded-2xl border border-white/20 bg-background/80"
              >
                <img
                  src={cenario.imagem}
                  alt={cenario.imagemAlt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <div className="p-5">
                  <h4 className="mb-2 font-semibold">{cenario.titulo}</h4>
                  <p className="text-sm text-muted-foreground">{cenario.frase}</p>
                </div>
              </article>
            ))}
          </div>

          <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tecnologias usadas na AERO Visão">
            {tags.map((tag) => (
              <li key={tag} className="rounded bg-gray-100 px-2 py-1 text-xs text-black">
                {tag}
              </li>
            ))}
          </ul>

          <p className="mt-6 rounded-2xl border border-border bg-card/50 p-5 text-sm leading-relaxed text-foreground">
            Status: demonstração do MVP (Fase 0), com painel de demonstração. Próximos passos: alerta no Telegram e
            piloto com câmera real.
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#contato"
              aria-label="Quer testar na sua operação? Fala comigo (ir para a seção de contato)"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-auto gap-2 whitespace-normal px-5 py-3 text-center",
              )}
            >
              Quer testar na sua operação? Fala comigo
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
