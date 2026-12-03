import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
    return <section id="accueil" className="relative min-h-screen flex flex-col items-center justify-center px-4">

        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                    <span className="opacity-0 animate-fade-in">Bonjour !</span>
                    <span className="text-gradient opacity-0 animate-fade-in-delay-1"> {" "}Je me présente, je m'appelle </span>
                    <span className="text-primary ml-2 opacity-0 animate-fade-in-delay-2">{" "}Ilerioluwa Olayode</span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                    Étudiant en 2<sup>e</sup> année de BTS SIO option SLAM (développement d'applications et web), j'aide les petites entreprises à gagner du temps : j'automatise leurs tâches répétitives (bots, scraping de données) et je mets en place leurs boutiques et sites avec des outils no-code comme WordPress, Shopify ou Webflow.
                    Je recherche une alternance pour septembre 2027 en Île-de-France, pour continuer à monter en compétences sur des projets réels.
                </p>

                <div className="flex flex-wrap justify-center gap-3 opacity-0 animate-fade-in-delay-3">
                    <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
                        Recherche alternance
                    </span>
                    <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
                        Septembre 2027
                    </span>
                    <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
                        Île-de-France
                    </span>
                </div>

                <div className="opacity-0 animate-fade-in-delay-4">
                    <a href="#projets" className="cosmic-button">
                        Découvrez mes projets
                    </a>
                </div>
            </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
            <span className="text-sm text-muted-foreground mb-2">Scroll</span>
            <ArrowDown className="h-5 w-5 text-primary"/>
        </div>
    </section>
};