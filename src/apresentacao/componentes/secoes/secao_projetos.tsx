import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Github, Play, X } from "lucide-react";
import { Button } from "@/compartilhado/interface/botao";

type ProjetoPortfolio = {
  titulo: string;
  descricao: string;
  tags: string[];
  github?: string;
  video?: string;
  imagem: string;
  imagemAlt: string;
};

const projetos: ProjetoPortfolio[] = [
  {
    titulo: "AXIS automate",
    descricao:
      "Pipeline de dados de operações de campo: robôs RPA extraem os relatórios diários dos portais operacionais, os dados são tratados e consolidados em SQLite e Google Sheets, e os relatórios gerenciais (KPIs, gráficos e Excel) são disparados por e-mail e publicados em painéis web. Inclui a geração automática dos arquivos padrão de baixa de materiais.",
    tags: ["Python", "Selenium", "pandas", "SQLite", "Google Sheets API", "Supabase", "Excel", "ETL"],
    github: "https://github.com/Armandorocha13/axis-automate",
    imagem: "/projetos/axis-automate.webp",
    imagemAlt: "Interface do AXIS automate aberta no Painel de Controle dos Robôs de extração",
  },
  {
    titulo: "AERO Visão",
    descricao:
      "MVP de segurança por câmera com visão computacional: um script em Python detecta pessoa, capacete e colete refletivo no vídeo, desenha a área de risco na tela e registra alerta com foto da ocorrência quando alguém entra na zona. Demonstração com três cenários reais (pedreira, galpão logístico e canteiro de obra), modelo YOLOv8 de EPI rodando local em ONNX, sem custo de API.",
    tags: ["Python", "OpenCV", "YOLOv8", "ONNX Runtime", "Visão Computacional"],
    video: "/projetos/aero-visao-demo.mp4",
    imagem: "/projetos/aero-visao.webp",
    imagemAlt:
      "Demonstração da AERO Visão detectando trabalhadores de capacete e colete em canteiro de obra, com área de risco desenhada na tela",
  },
];

export const ProjectsSection = () => {
  const [videoAberto, setVideoAberto] = useState<ProjetoPortfolio | null>(null);
  const ref = useRef(null);

  useEffect(() => {
    if (!videoAberto) return;
    const fecharComEsc = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setVideoAberto(null);
    };
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [videoAberto]);
  const estaVisivel = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projetos" className="section-padding" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={estaVisivel ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="mono mb-4 block">
            <span className="text-foreground">05.</span> Projetos
          </span>

          <h2 className="heading-lg mb-16">
            Trabalhos<br />
            <span className="text-muted-foreground">em destaque</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={estaVisivel ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {projetos.map((projeto) => {
            return (
              <article
                key={projeto.titulo}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-background/80 text-center"
              >
                <a
                  href={projeto.imagem}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-white/10"
                  aria-label={`Abrir a imagem da interface do ${projeto.titulo} em tamanho real`}
                >
                  <img
                    src={projeto.imagem}
                    alt={projeto.imagemAlt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-opacity hover:opacity-90"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-lg font-semibold">{projeto.titulo}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">{projeto.descricao}</p>

                  <div className="mb-6 flex flex-wrap justify-center gap-2">
                    {projeto.tags.map((tag) => (
                      <span key={tag} className="rounded bg-gray-100 px-2 py-1 text-xs text-black">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex justify-center gap-3">
                    {projeto.video && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2"
                        onClick={() => setVideoAberto(projeto)}
                      >
                        <Play className="h-4 w-4" />
                        Ver demonstração
                      </Button>
                    )}
                    {projeto.github && (
                      <a href={projeto.github} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="outline" className="gap-2">
                          <Github className="h-4 w-4" />
                          Ver repositório
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>

      {videoAberto?.video && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Demonstração do ${videoAberto.titulo}`}
          onClick={() => setVideoAberto(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-background"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3">
              <h3 className="text-base font-semibold">{videoAberto.titulo} - demonstração</h3>
              <button
                type="button"
                onClick={() => setVideoAberto(null)}
                aria-label="Fechar demonstração"
                className="rounded-full p-1 transition-opacity hover:opacity-70"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <video
              src={videoAberto.video}
              poster={videoAberto.imagem}
              controls
              autoPlay
              playsInline
              preload="none"
              className="aspect-video w-full bg-black"
            />
            <div className="grid grid-cols-3 gap-2 p-4">
              {[
                { src: "/projetos/alerta-pedreira.jpg", legenda: "Alerta na pedreira" },
                { src: "/projetos/alerta-galpao.jpg", legenda: "Alerta no galpão logístico" },
                { src: "/projetos/alerta-obra.jpg", legenda: "Alerta no canteiro de obra" },
              ].map((foto) => (
                <figure key={foto.src}>
                  <img src={foto.src} alt={foto.legenda} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
                  <figcaption className="mt-1 text-center text-xs text-muted-foreground">{foto.legenda}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

