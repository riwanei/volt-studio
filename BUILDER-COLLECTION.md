# Collection de pages VOLT

Dix compositions pour le même brief : Signature, Horizon, Atelier, Pulse, Sauge, Orbit, Folio, Riviera, Signal, Monolithe.

- La galerie se filtre par Élégant, Audacieux, Essentiel.
- Sélectionner un modèle applique sa palette et conserve le contenu du brief.
- La composition et la couleur sont sauvegardées dans la sauvegarde locale existante et incluses dans la sauvegarde JSON.
- Comparaison de deux compositions, aperçu mobile, export HTML autonome du modèle choisi.
- Aucune image distante, bibliothèque tierce ni service supplémentaire nécessaire pour les pages exportées. Les visuels sont des compositions CSS abstraites.
- Le mode brouillon conserve les coordonnées inactives ; les validations de livraison existantes sont conservées.

Validation : `node tests/templates.cjs`, vérification de syntaxe des scripts. Contrôle navigateur de la galerie, comparaison, filtre, sélection persistante et export. Contrôle des dix aperçus à 375px sans débordement horizontal avec le brief de démonstration. Les contenus réels plus longs doivent être contrôlés avant livraison.
