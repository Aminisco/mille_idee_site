// Mention RGPD du formulaire de commande : à afficher sous le formulaire de commande
// (src/app/pages/boutique/boutique.html) à l'ouverture de la boutique. Elle n'est affichée nulle part pour l'instant.
// Avant de l'afficher :
// - confirmer dans Netlify que l'adresse IP est bien enregistrée avec chaque envoi de formulaire ;
// - confirmer le DPA (contrat de sous-traitance) avec Netlify et le cadre du transfert vers les États-Unis ;
// - mettre en place la purge des commandes 3 mois après leur remise.
export const ORDER_PRIVACY_NOTICE =
  "Mille Idées asbl (Rue Timmermans 78, 1190 Forest, BCE 1006.798.137) utilise ton nom, ton email et ta remarque uniquement pour traiter ta commande et te répondre (mesures avant contrat, art. 6.1.b RGPD). Ils sont enregistrés avec ton adresse IP chez Netlify, notre hébergeur (États-Unis), puis supprimés 3 mois après la remise de ta commande. Tu peux demander à les voir, les corriger ou les effacer : milleidees1190@gmail.com. Tu peux aussi introduire une réclamation auprès de l'Autorité de protection des données. Moins de 13 ans ? Demande à un parent de commander pour toi. N'écris rien de sensible dans la remarque.";
