# HYDRO-DOOM — Atelier Émotions (Colère · Individuel)

Jeu éducatif FPS rétro (raycaster 2.5D en HTML/CSS/JS vanilla) conçu pour un atelier individuel sur la gestion de la colère (**FEU = FÂCHÉ**).

## Niveaux
1. **🏫 Niveau 1 — Ma Salle de Classe** : découverte des moyens externes (eau, tente calme, vélo stationnaire, bac sensoriel, lézard lourd) et de la roue des moyens internes. Boss : *L'Examen*.
2. **🏀 Niveau 2 — Le Gymnase** : gestion de la surcharge, des chutes (mise à terre) et du piège des ballons sous la colère. Boss : *Le Prof d'Éduc*.
3. **🌳 Niveau 3 — La Cour de Récré** : balançoires souvent occupées, autonomie avec les moyens internes (Clic droit). Boss : *La Cloche d'École*.

## Lancer le jeu
Ouvrir simplement `index.html` dans un navigateur moderne (compatible `file://` et GitHub Pages).

---

## Changelog

### 2026-12-10
- **Nouvel ennemi « Trop de bruit » (`too_much_noise`)** : ajouté aux Niveaux 2 (Gymnase, Rounds 1 et 2) et 3 (Cour de récré, Round 2) avec un sprite animé de haut-parleur vibrant à ondes sonores.
- **Bilan « Mon Coffre à Outils Calme »** : sauvegarde locale (`localStorage`) des niveaux complétés, du moyen préféré choisi par lieu lors de la prévention et du total des moyens internes/externes utilisés, affiché dans l'écran de victoire et le guide (avec bouton *Nouvel élève*).
- **Menu Pause amélioré** : accès direct aux boutons **Son / Muet**, **Sensibilité souris** (*Lent / Normal / Rapide*, mémorisée) et **Guide & Niveaux**.
- **Accessibilité & Pédagogie** :
  - Mélange aléatoire des options de réponse dans les quiz des moyens internes.
  - Ajout d'étiquettes texte lisibles sous les icônes de la modale de prévention.
- **Feedback de tir** : ajout d'un hitmarker cyan autour du réticule central lors des impacts au fusil à eau.
- **Corrections de bugs** :
  - Correction des libellés de cartes (`Carte Bug` / `Carte Défi` / `Carte Inquiétude`) et des noms de boss (`Examen` / `Prof d'Éduc` / `Cloche`) suite au passage à 3 niveaux.
  - Suppression du code mort `openLevel2IntroModal()`.
