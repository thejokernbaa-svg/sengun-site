# SENGÜN — site fan consacré à Alperen Şengün

Site responsive en français, prêt à être déployé sur Vercel.

## Contenu
- Accueil éditorial sombre / rouge, adapté au mobile
- Moyennes de saison (points, rebonds, passes)
- Tableau des cinq derniers matchs
- Parcours du joueur
- Lien vers le profil officiel NBA

## Données et actualisation
Le site contient un jeu de données de référence relevé sur le profil officiel NBA le 19 décembre 2026. Le bouton « Actualiser » appelle `/api/player`, une fonction serveur Vercel qui interroge les endpoints NBA Stats. Les services NBA peuvent limiter ou modifier leur API : si l'API est indisponible, les données de référence restent affichées et le site le signale.

## Déploiement
1. Crée un dépôt GitHub et ajoute tous les fichiers de ce dossier.
2. Connecte le dépôt à https://vercel.com/ (import project).
3. Vercel détecte automatiquement `api/player.js` comme fonction serverless.
4. Clique sur Deploy : Vercel fournit une adresse publique `*.vercel.app`.
5. Pour un nom de domaine personnalisé, ajoute-le ensuite dans Settings > Domains sur Vercel.

Aucune clé API ni variable secrète n'est requise pour la version actuelle.

## Lancer en local
La page statique peut être ouverte avec un serveur local, mais `/api/player` ne fonctionnera que sur un environnement Vercel (ou un émulateur Vercel). Pour tester le rendu : `python -m http.server 8000`, puis ouvre `http://localhost:8000`.

## Sources
- Profil officiel : https://www.nba.com/player/1630578/alperen-sengun/profile
- Fonction de statistiques NBA : https://stats.nba.com/
- Projet fan indépendant, non affilié à la NBA ni aux Houston Rockets.

## À noter
La carte des tirs et les statistiques avancées détaillées ne sont pas incluses : il faut un flux de données de tirs fiable et suffisamment détaillé pour les afficher sans inventer de positions ou de pourcentages.
