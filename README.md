# VOLT Studio

Atelier commercial et créateur de pages pour indépendants. Version complète : dashboard, dix modèles, comparaison, aperçu mobile, export HTML, suivi commercial, ressources et guide PDF.

## Démarrage

Ouvrir `dist/index.html` dans un navigateur. Pour un serveur local : `python -m http.server 8000 --directory dist`.

## Vérifications

Node.js 20 ou supérieur : `npm test`. Aucune dépendance à installer.

## Vercel

Importer ce dépôt. Framework : Other. Build : `npm test`. Output : `dist`. Configuration fournie dans `vercel.json`.

L’authentification ChatGPT du site original ne fait pas partie du code. Utiliser la protection Vercel pour garder cet atelier privé. Les données et briefs restent dans le stockage local du navigateur : exporter la sauvegarde JSON depuis l’ancienne adresse, puis la restaurer sur la nouvelle. Ne jamais committer ces sauvegardes.

## Contenu

- `dist/` : HTML, CSS, JavaScript, logo et ressources.
- `tests/templates.cjs` : génération et validation des dix modèles.
- `BUILDER-COLLECTION.md` : fonctionnement du créateur.

Les coordonnées sont inactives en mode démonstration. Une livraison réelle exige de compléter les champs de validation. Les exports sont autonomes, sans formulaire serveur ni paiement connecté. Les pages AKO hébergées séparément restent accessibles par leur lien ; leur code n’est pas inclus dans ce projet VOLT.

Les anciennes fiches de prospection ont été retirées de cette copie GitHub/Vercel.
