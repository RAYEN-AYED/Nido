# Nido — Trouvez l'endroit où vous poser.

Projet vitrine du 4 décembre 2026 : le site d'une agence immobilière qui réunit le catalogue, la carte des quartiers, le comparatif, le simulateur de crédit et la prise de rendez-vous sur une seule page (agence, ville de Vallmont, biens et prix fictifs).

## Ouvrir
Double-cliquez sur `index.html`. Aucun serveur, aucune connexion ni clé API n'est nécessaire (les polices sont incluses dans `fonts.css`, les photos dans `images/`).

## Fonctions
- **Catalogue** : 12 biens en photo, recherche sans tenir compte des accents, filtres par type (aussi au clavier), budget maximum, nombre de pièces, tri (prix, surface, prix au m²), état vide avec réinitialisation.
- **Favoris** : cœur sur chaque bien, compteur animé dans l'en-tête, filtre « Mes favoris », mémorisés dans le navigateur.
- **Fiche bien** : modale avec surface, pièces, année, atouts et étiquette énergie ; raccourcis vers la visite et le simulateur pré-remplis (Échap, clic sur le fond, focus piégé).
- **Comparateur** : jusqu'à 3 biens côte à côte, meilleures valeurs mises en évidence.
- **Carte des quartiers** : repères de prix qui suivent les filtres, fiche résumée au clic ou au clavier.
- **Simulateur de crédit** : prix, apport, durée et taux ; mensualité qui défile, anneau capital / intérêts et courbe du capital restant dû animée.
- **Visite** : choix du jour et du créneau (créneaux complets grisés), formulaire validé (bien, nom, téléphone, e-mail, consentement) et confirmation avec référence.
- **Thème clair / sombre** mémorisé, version mobile complète avec menu, navigation au clavier, animations réduites si le système le demande.

## Photos
Les photos du dossier `images/` viennent d'Unsplash (licence Unsplash, usage libre). Merci à : Keren Fedida, Avi Werde, Huy Nguyen, todd kent, Minh Pham, Frames For Your Heart, Zac Gudakov, Aaron Huber, Florian Schmidinger, Collov Home Design, vu anh et Med Badr Chemmaoui. Les biens, adresses et prix associés sont fictifs.

## Tests
```
pip install playwright
python -m playwright install chromium
python tests/test_e2e.py
```
29 scénarios lancés en desktop (1440×900) et en mobile (390×844). Résultats : `tests/RESULTATS.md`.
