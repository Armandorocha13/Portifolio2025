import { ViteReactSSG } from "vite-react-ssg";

import { rotas } from "@/aplicacao/rotas";
import "@fontsource/orbitron/700.css";
import "@fontsource/inter/900.css";
import "@/estilos/global.css";

// Nenhuma rota usa "loader", mas o vite-react-ssg busca mesmo assim um arquivo com o hash do build
// a cada navegação. Depois de um novo deploy, uma aba antiga pede um arquivo que não existe mais e quebra.
// Com o índice já vazio, essa busca não acontece. Remova se alguma rota passar a usar "loader".
if (typeof window !== "undefined") {
  Object.assign(window, { __VITE_REACT_SSG_STATIC_LOADER_MANIFEST__: {} });
}

// Gera um HTML por rota no build e hidrata no navegador
export const createRoot = ViteReactSSG({ routes: rotas });
