# Liste des tâches - Refonte Université d'Antananarivo

- [x] Mettre à jour la page d'accueil avec 6 événements au lieu de 3
- [x] Créer la page "L'Université" (/universite)
- [x] Créer la page "Formations" (/formations)
- [x] Créer la page "Recherche" (/recherche)
- [x] Créer la page "Vie au Campus" (/campus)
- [x] Créer la page "Actualités" (/actualites)
- [x] Créer la page "Contacts" (/contacts)
- [x] Mettre à jour le routing dans App.tsx pour inclure toutes les nouvelles pages
- [x] Créer la page "Organigramme" (/universite/organigramme)
- [x] Mettre à jour le composant Header pour refléter exactement les captures d'écran
- [x] Mettre à jour la page Organigramme pour correspondre visuellement à la capture (style bleu institutionnel)
- [x] Naviguer sur www.univ-antananarivo.mg pour récupérer le contenu réel
- [x] Mettre à jour Home.tsx avec le contenu réel
- [x] Mettre à jour Universite.tsx avec le contenu réel
- [x] Mettre à jour Formations.tsx avec le contenu réel
- [x] Mettre à jour Recherche.tsx avec le contenu réel
- [x] Mettre à jour Campus.tsx avec le contenu réel
- [x] Mettre à jour Contacts.tsx avec les coordonnées réelles
- [x] Créer la page Organisation (Organisation, Logos, PV, Correspondances)
- [x] Créer la page Scolarité (Diplômes, Bac, Admission, Orientation, LMD)
- [x] Créer la page Recherche Détails (Formulaires, Doctoriales, Promotion, Cellule)
- [x] Créer la page Bibliothèque
- [x] Créer la page Bourses
- [x] Créer la page Relations Détails (Politique, Coopérations, Univ. Etrangères)
- [x] Mettre à jour App.tsx avec les nouvelles routes
- [x] Mettre à jour Header.tsx avec les liens corrects
- [x] Mettre à jour le bouton "Espace Étudiant" dans le Header pour inclure un menu déroulant avec 3 choix : Étudiant, Enseignant, Admin
- [x] Mettre à jour le titre de la section événements sur la page d'accueil pour "Événements à venir de notre institution"
- [ ] Refondre entièrement la page d'accueil pour correspondre exactement à la structure du template Unipix fourni (Hero, About, Stats, Academics, Campus Life, Tuition, Scholarships, Alumni, Feedback, News)

## Back-Office & MongoDB Integration
- [x] Résoudre les conflits de fusion après upgrade vers web-db-user
- [x] Installer et configurer MySQL (Drizzle ORM)
- [x] Créer les schémas MySQL pour Actualités, Événements, Établissements et Formations
- [x] Développer l'interface d'administration (Dashboard Admin)
- [x] Implémenter l'authentification sécurisée pour l'admin
- [ ] Créer les formulaires CRUD pour les Actualités
- [ ] Créer les formulaires CRUD pour les Événements
- [ ] Connecter le frontend aux données dynamiques MongoDB
- [ ] Tester le système complet de gestion de contenu

## Ajustements Visuels
- [x] Décaler le menu de navigation vers la droite dans le Header
- [x] Ajouter des touches de couleur jaune et verte dans la page d'accueil

## Ajustements Couleurs Hero
- [x] Changer le texte "Bienvenue" en blanc au lieu de jaune

## Section Relations Internationales
- [x] Remplacer le fond de couleur par une image de fond

## Section Nos Établissements
- [x] Remplacer les icônes génériques par des images réelles des bâtiments de l'UA

## Page Formations/Établissements
- [x] Remplacer l'image de fond de l'en-tête par une photo de l'UA

## Images des Cartes d'Établissements
- [x] Remplacer toutes les images Unsplash des cartes d'établissements par des photos de l'UA

## Interface d'Administration Complète
- [x] Développer les API tRPC pour CRUD complet (create, update, delete)
- [x] Créer le Dashboard Admin avec navigation vers les 4 gestionnaires
- [x] Développer le gestionnaire d'Actualités avec liste, recherche, pagination, CRUD
- [x] Développer le gestionnaire d'Événements avec liste, recherche, pagination, CRUD
- [x] Développer le gestionnaire d'Établissements avec liste, recherche, pagination, CRUD
- [x] Développer le gestionnaire de Formations avec liste, recherche, pagination, CRUD
- [ ] Implémenter l'upload d'images avec prévisualisation
- [x] Ajouter la validation des formulaires
- [x] Tester toutes les fonctionnalités CRUD

## Page d'Authentification
- [x] Créer la page Login avec design professionnel
- [x] Ajouter le bouton de connexion OAuth Manus
- [x] Implémenter la redirection après connexion réussie
- [x] Gérer les redirections pour les utilisateurs non connectés vers /login
- [ ] Tester le flux complet d'authentification

## Refonte Interface Admin Style WordPress
- [x] Créer un layout avec sidebar permanente (menu latéral)
- [x] Ajouter une barre supérieure avec profil utilisateur et notifications
- [x] Créer un tableau de bord avec statistiques et widgets
- [ ] Ajouter des actions groupées (sélection multiple, suppression en masse)
- [ ] Implémenter la pagination avancée
- [ ] Ajouter des filtres rapides (Tous, Publiés, Brouillons)
- [ ] Créer un menu déroulant "Actions groupées"
- [ ] Ajouter un indicateur de nombre d'éléments sélectionnés
- [ ] Améliorer les formulaires avec sections collapsibles
- [ ] Tester toutes les nouvelles fonctionnalités

## Upload d'Images et Gestion de Contenu WordPress-Style
- [x] Configurer l'API d'upload S3 côté serveur
- [x] Créer le composant ImageUploader avec drag & drop
- [x] Ajouter la prévisualisation d'images avant upload
- [x] Intégrer l'upload dans les formulaires d'actualités
- [x] Intégrer l'upload dans les formulaires d'événements
- [x] Intégrer l'upload dans les formulaires d'établissements
- [ ] Intégrer l'upload dans les formulaires de formations
- [ ] Ajouter un éditeur de texte riche (TipTap ou similaire)
- [ ] Créer une bibliothèque média pour gérer les images uploadées
- [ ] Tester l'upload et la suppression d'images

## Enrichissement du Schéma Formations
- [x] Enrichir le schéma de base de données avec nouveaux champs (responsable, contact, secteurs, parcours)
- [x] Créer une table parcours liée aux formations
- [x] Migrer la base de données avec les nouveaux champs
- [x] Mettre à jour les API CRUD pour gérer les nouveaux champs
- [x] Refondre le formulaire de gestion des formations avec sections
- [ ] Ajouter la gestion des parcours (ajout/suppression dynamique)
- [x] Intégrer l'upload d'images dans le formulaire de formations
- [ ] Tester la création et modification de formations complètes

## Système de Gestion de Contenu Dynamique (CMS Gutenberg-like)
- [x] Étendre le schéma de base de données avec table content_blocks
- [x] Créer les types de blocs (paragraph, heading, image, video, quote, list, code, etc.)
- [x] Développer les API CRUD pour les blocs de contenu
- [x] Créer le composant BlockEditor (éditeur par blocs type Gutenberg)
- [x] Implémenter l'ajout/suppression/réorganisation de blocs (drag & drop)
- [x] Intégrer un éditeur Markdown riche pour les blocs de texte
- [x] Créer les composants de rendu pour chaque type de bloc
- [ ] Développer la page de détail formation (/formations/[slug])
- [ ] Afficher le contenu dynamique avec les blocs sur la page publique
- [ ] Tester la création et modification de contenu avec l'éditeur

## Intégration Rendu Blocs et Menu Gestion de Contenu
- [x] Ajouter un menu "Gestion de Contenu" dans la sidebar admin
- [x] Créer une page listant toutes les formations avec bouton "Gérer le contenu"
- [x] Intégrer le composant BlockRenderer dans la page FormationDetail
- [x] Récupérer et afficher les blocs de contenu dynamique depuis l'API
- [ ] Tester l'affichage du contenu dynamique sur la page publique

## Connexion Pages Publiques à la Base de Données
- [x] Refondre la page Actualités pour afficher les données dynamiques depuis l'API
- [x] Refondre la page Événements pour afficher les données dynamiques depuis l'API
- [x] Ajouter la pagination sur les pages Actualités et Événements
- [ ] Tester l'affichage du contenu dynamique sur les pages publiques

## Peuplement Base de Données et Connexion Front-Office
- [x] Créer un script de peuplement avec données réalistes (actualités, événements, formations)
- [x] Créer un document SEED_DATA.md avec toutes les données à insérer via le back-office
- [x] Connecter la page d'accueil aux données dynamiques (actualités récentes)
- [x] Connecter la page Formations aux données dynamiques avec recherche fonctionnelle
- [x] Tester l'affichage du contenu dynamique après insertion via le back-office

## Peuplement Automatique de la Base de Données
- [x] Créer un script utilisant l'API tRPC pour insérer les données automatiquement
- [x] Exécuter le script pour peupler actualités, événements et formations
- [x] Vérifier l'affichage des données sur le site public

## Correction Affichage des Images
- [x] Remplacer les chemins d'images locaux par des URLs Unsplash réelles
- [x] Mettre à jour toutes les actualités, événements et formations dans la base de données
- [x] Vérifier l'affichage correct des images sur toutes les pages

## Correction Erreur Accessibilité DialogTitle
- [x] Identifier tous les Dialog sans DialogTitle
- [x] Ajouter DialogTitle caché (sr-only) dans ManusDialog
- [x] Vérifier que l'erreur est résolue

## Push Code Source vers GitHub
- [ ] Cloner le dépôt abakeely/univ-tana
- [ ] Copier tous les fichiers du projet
- [ ] Créer un commit avec message descriptif
- [ ] Pousser vers GitHub
