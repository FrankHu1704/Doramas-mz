export function TmdbSetupNotice() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="mb-3 text-2xl font-bold">Falta configurar a chave do TMDB</h1>
      <p className="text-muted">
        Este site busca os dados dos doramas na API gratuita do TMDB. Crie uma conta em{" "}
        <a href="https://www.themoviedb.org/signup" target="_blank" rel="noreferrer" className="text-primary hover:underline">
          themoviedb.org
        </a>
        , gere uma chave de API (v3 auth) em Configurações → API, e adicione{" "}
        <code className="rounded bg-surface px-1.5 py-0.5">TMDB_API_KEY</code> no arquivo{" "}
        <code className="rounded bg-surface px-1.5 py-0.5">.env.local</code>. Veja o README para o passo a passo completo.
      </p>
    </div>
  );
}
