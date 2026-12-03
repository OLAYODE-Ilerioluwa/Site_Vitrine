import {Bot, User , Briefcase} from "lucide-react";


export const AboutMe = () => {

    return (
        <section id="about" className="py-24 px-4 relative">
                {" "}
                <div className="container mx-auto max-w-5xl">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                        À propos de <span className="text-primary">moi</span>
                    </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">

                            <h3 className="text-2xl font-semibold"> Un jeune développeur passionné par la programmation </h3>

                            <p className="text-muted-foreground">
                                Étudiant en BTS SIO, option SLAM (Solutions Logicielles et Applications), je me forme au développement d'applications, de sites web et de bases de données, ainsi qu'à la collecte de données.
                                Cette spécialisation m'a permis d'apprendre différents langages comme Java, HTML/CSS, JavaScript, Python, PHP ou encore React.
                                Je réalise des sites responsifs, accessibles et des applications web performantes en utilisant des technologies modernes.
                            </p>

                            <p className="text-muted-foreground">
                                J'ai créé mon auto-entreprise (Studio NVXL) après ma première année, pour mettre en pratique ce que j'apprends, me lancer un défi et gagner en expérience : automatisation de tâches répétitives, scraping de données, mise en place de boutiques et de sites avec WordPress, Shopify et Webflow, et relation directe avec les clients.
                                Ces missions m'ont appris à travailler en autonomie comme en équipe, à communiquer avec des interlocuteurs non techniques et à m'adapter rapidement à de nouvelles technologies.
                            </p>

                            <p className="text-muted-foreground">
                                Je recherche actuellement une alternance pour septembre 2027, en Île-de-France, dans le développement d'applications ou de sites web.
                                Si vous avez une opportunité, une idée de projet ou un processus à automatiser, je suis à votre disposition.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                                <a href="#contact" className="cosmic-button">
                                    {" "}
                                    Contactez-moi
                                </a>

                                <a href="/cv.pdf" download="CV_Ilerioluwa_Olayode.pdf" className="px-6 py-2 rounded-full border-primary hover:bg-primary/10 transition-colors duration-300">
                                    Télécharger mon CV
                                </a>


                            </div>

                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            <div className="gradient-border p-6 ">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-full bg-primary/10">
                                        <Bot className="h-6 w-6 text-primary"/>
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-lg"> Automatisation & scraping </h4>

                                        <p className="text-muted-foreground">
                                            Extraction de données web, bots de notification et automatisation des tâches répétitives pour économiser des heures de travail manuel.
                                        </p>

                                    </div>
                                </div>
                            </div>
                            <div className="gradient-border p-6 ">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-full bg-primary/10">
                                        <User className="h-6 w-6 text-primary"/>
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-lg"> Formation BTS SIO option SLAM </h4>

                                        <p className="text-muted-foreground">
                                            Option Solutions Logicielles et Applications : conception, développement et maintenance d'applications, avec des bases solides en algorithmique, bases de données et architecture web.
                                        </p>

                                    </div>
                                </div>
                            </div>
                            <div className="gradient-border p-6 ">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-full bg-primary/10">
                                        <Briefcase className="h-6 w-6 text-primary"/>
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-lg"> Services freelance </h4>

                                        <p className="text-muted-foreground">
                                            Intégration no-code (WordPress, Shopify, Webflow) et automatisations sur mesure pour particuliers et entreprises, via mon auto-entreprise.
                                        </p>

                                    </div>
                                </div>
                            </div>


                    </div>
                </div>

            </div>

        </section>
    

    );

};