# README

## 1. Structure du projet

Le projet est une application **React** organisée de manière modulaire afin de faciliter la lisibilité et la maintenance du code.

- `src/`
    - `components/` : composants réutilisables (Header, Footer, etc.)
    - `pages/` : pages principales du site
        - `Home` : page d’accueil (site vitrine)
        - `Categories` : affichage des catégories de produits
        - `Product` : pages de présentation des produits
        - `Delivery` : informations de livraison
        - `Payment` : informations de paiement (sans transaction réelle)
    - `App.jsx` : gestion du routage et structure globale de l’application
    - `index.css` : styles globaux, variables CSS et configuration Tailwind

La navigation entre les pages est assurée par **React Router**.

---

## 2. Choix du framework et des technologies

- **React** : framework choisi pour son approche par composants, facilitant la séparation des responsabilités, la réutilisabilité du code et la maintenance à long terme. React permet également une gestion efficace de l’interface utilisateur dans le cadre d’une refonte ergonomique.
- **React Router** : utilisé pour gérer la navigation entre les différentes pages du site sans rechargement complet, améliorant ainsi l’expérience utilisateur.
- **Tailwind CSS** : framework CSS utilitaire permettant un prototypage rapide et une forte cohérence graphique. Son utilisation favorise le respect des principes ergonomiques (espacements, hiérarchie visuelle, responsive design) tout en limitant la surcharge de CSS personnalisé.

Ces choix technologiques s’inscrivent dans une démarche de modernisation d’un site initialement conçu en 1997, en appliquant des standards actuels du développement front-end et de l’ergonomie web.

---

## 3. Instructions pour lancer le projet

1. Cloner le dépôt du projet
2. Installer les dépendances :
    
    ```
    npm install
    ```
    
3. Lancer le serveur de développement :
    
    ```
    npm run dev
    ```
    
4. Ouvrir l’application dans le navigateur à l’adresse indiquée dans le terminal (par défaut : `http://localhost:5173`)

---

## 4. Répartition du travail au sein du binôme

Le travail a commencé par une réflexion commune sur le **design global**, incluant la charte graphique, les wireframes, le zoning et les maquettes.

Ensuite, chaque membre du binôme a pris en charge le développement d’une ou plusieurs pages dédiées, tout en respectant l’identité visuelle et les choix ergonomiques définis ensemble.
