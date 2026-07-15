export function Footer() {
  return (
    <footer className="mt-16 border-t border-border/60 px-4 py-8 text-center text-sm text-muted">
      <p>
        Doramas MZ é um catálogo e organizador de doramas — as informações vêm do{" "}
        <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer" className="underline hover:text-foreground">
          TMDB
        </a>
        . Assista sempre em serviços de streaming licenciados.
      </p>
      <p className="mt-2">Este produto usa a API do TMDB, mas não é endossado ou certificado pelo TMDB.</p>
    </footer>
  );
}
