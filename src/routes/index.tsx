import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/chevalor-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CHEVALOR SOLUTIONS — Bientôt disponible" },
      { name: "description", content: "Nous construisons votre prochaine expérience digitale. Le site CHEVALOR SOLUTIONS sera bientôt disponible." },
      { property: "og:title", content: "CHEVALOR SOLUTIONS — Bientôt disponible" },
      { property: "og:description", content: "Nous construisons votre prochaine expérience digitale. Encore un peu de patience !" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComingSoon,
});

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand-plaque brand-plaque-small" : "brand-plaque"}>
      <img src={logo.url} alt="CHEVALOR SOLUTIONS" width="1920" height="510" fetchPriority="high" />
    </span>
  );
}

function ComingSoon() {
  return (
    <div className="coming-soon relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground">
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <div className="ambient-scene" aria-hidden="true">
        <div className="ambient-light" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="orbit-point" />
        <div className="fine-texture" />
      </div>
      <header className="site-header relative z-10 flex items-center justify-between">
        <Link to="/" aria-label="CHEVALOR SOLUTIONS — Accueil" className="brand-link"><BrandLogo compact /></Link>
        <nav aria-label="Navigation principale">
          <Link to="/" aria-current="page" className="home-link">Accueil<span aria-hidden="true" /></Link>
        </nav>
      </header>
      <main id="contenu" className="hero relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <div className="hero-content">
          <div className="hero-brand entrance"><BrandLogo /></div>
          <p className="launch-status entrance"><span className="status-dot" aria-hidden="true" />Bientôt disponible</p>
          <h1 className="entrance">Nous construisons votre<br className="desktop-break" /> prochaine <span className="gold-text">expérience digitale.</span></h1>
          <div className="gold-divider entrance" aria-hidden="true"><span /><i /><span /></div>
          <p className="supporting-copy entrance">Notre site sera bientôt disponible.<br />Encore un peu de patience !</p>
        </div>
        <div className="bottom-ornament" aria-hidden="true"><span /><i /></div>
      </main>
      <footer className="site-footer relative z-10 text-center">
        <p>© 2026 CHEVALOR SOLUTIONS. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
