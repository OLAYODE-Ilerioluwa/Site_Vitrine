import { Bot, Blocks } from "lucide-react";

const services = [
    {
        icon: Bot,
        title: "Automatisation & Scraping",
        tagline: "Gagnez du temps sur vos tâches répétitives",
        description:
            "J'automatise ce qui vous fait perdre du temps : collecte de données sur le web (prix concurrents, annonces, contacts), bots de notification, relances automatiques et connexion de vos outils entre eux.",
        features: [
            "Extraction de données web (scraping)",
            "Bots de notification (e-mail, Telegram, Slack)",
            "Automatisation de tâches répétitives",
            "Connexion de vos outils (Sheets, CRM, e-mail)",
        ],
        tags: ["Python", "BeautifulSoup", "Scrapy", "Selenium", "APIs"],
    },
    {
        icon: Blocks,
        title: "Intégration & No-code",
        tagline: "Votre boutique ou votre site, prêt à l'emploi",
        description:
            "Je mets en place des boutiques en ligne et des sites professionnels avec des outils éprouvés, livrés propres, rapides et faciles à gérer vous-même au quotidien.",
        features: [
            "Boutiques Shopify prêtes à vendre",
            "Sites WordPress sur mesure",
            "Sites Webflow haut de gamme",
            "Référencement (SEO) et formation à la gestion",
        ],
        tags: ["WordPress", "Shopify", "Webflow", "SEO"],
    },
];

export const Services = () => {
    return (
        <section id="services" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Mes <span className="text-primary">Services</span>
                </h2>
                <p className="text-center text-muted-foreground mb-14 max-w-2xl mx-auto">
                    J'aide les petites entreprises et les indépendants à gagner du temps :
                    j'automatise leurs tâches répétitives et je mets en place leurs outils en ligne.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service) => (
                        <article
                            key={service.title}
                            className="gradient-border card-hover flex flex-col p-8 text-left shadow-xs"
                        >
                            <div className="flex items-center gap-4 mb-5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <service.icon size={24} />
                                </span>
                                <div>
                                    <h3 className="text-xl font-semibold leading-tight">{service.title}</h3>
                                    <p className="text-sm text-primary">{service.tagline}</p>
                                </div>
                            </div>

                            <p className="mb-6 leading-relaxed text-muted-foreground">
                                {service.description}
                            </p>

                            <ul className="mb-6 space-y-2.5">
                                {service.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                        <span className="text-foreground/90">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto flex flex-wrap gap-2">
                                {service.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <p className="text-center text-muted-foreground mt-10">
                    Un besoin qui ne rentre dans aucune case ?{" "}
                    <a href="#contact" className="text-primary font-medium hover:underline">
                        Parlons-en
                    </a>{" "}
                    - le premier échange est gratuit.
                </p>
            </div>
        </section>
    );
};
