// Solo per i file dello studio: toglie il titolo principale (lo disegna il modello di pagina)
// e riscrive i link. Il file di partenza non viene modificato.
import { existsSync, statSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';
import { CARTELLA_STUDIO, REPO_STUDIO, daNomeCapitolo } from './repo-studio.mjs';

const CAPITOLO = /^studio\/(\d+_[^/]+\.md)$/;

export function riscriviLink(url, cartella) {
  if (url.startsWith('#')) return url;
  let percorso = url;
  const suGitHub = new RegExp(`^${REPO_STUDIO}/(?:blob|tree)/main/(studio/.+)$`).exec(url);
  if (suGitHub) percorso = '/' + suGitHub[1];
  else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) return url;

  const [, senzaAncora, ancora = ''] = /^([^#]*)(#.*)?$/.exec(percorso);
  const bersaglio = senzaAncora.startsWith('/')
    ? posix.normalize(senzaAncora.slice(1))
    : posix.normalize(posix.join(cartella, senzaAncora));
  if (bersaglio.startsWith('..')) throw new Error(`Link che esce dal repository dello studio: ${url}`);

  const locale = join(CARTELLA_STUDIO, bersaglio);
  // Un capitolo non ancora presente non ha una pagina: il link resta su GitHub.
  const capitolo = existsSync(locale) && CAPITOLO.exec(bersaglio);
  if (capitolo) return `/studi/ippocrate/${daNomeCapitolo(capitolo[1]).slug}/${ancora}`;

  const tipo = existsSync(locale) && statSync(locale).isDirectory() ? 'tree' : 'blob';
  return `${REPO_STUDIO}/${tipo}/main/${bersaglio.replace(/^\.\/?$/, '')}${ancora}`;
}

export default function remarkStudio() {
  return (albero, file) => {
    if (!file.path) return;
    const relativo = relative(CARTELLA_STUDIO, file.path).split(sep).join('/');
    if (relativo.startsWith('..')) return;

    if (CAPITOLO.test(relativo)) {
      const titolo = albero.children.findIndex((n) => n.type === 'heading' && n.depth === 1);
      if (titolo >= 0) albero.children.splice(titolo, 1);
    }

    const visita = (nodo) => {
      if (nodo.type === 'link' || nodo.type === 'definition') {
        nodo.url = riscriviLink(nodo.url, posix.dirname(relativo));
      }
      nodo.children?.forEach(visita);
    };
    visita(albero);
  };
}
