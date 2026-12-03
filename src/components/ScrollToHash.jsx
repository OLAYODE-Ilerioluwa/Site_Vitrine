import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Fait défiler la page vers la section correspondant au hash de l'URL
// (ex: /#services), y compris après un changement de page React Router.
export const ScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.replace("#", "");
    // Petit délai pour laisser React rendre la page cible avant de chercher l'élément
    const timeout = setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [hash]);

  return null;
};
