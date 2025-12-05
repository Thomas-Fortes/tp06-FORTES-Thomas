# Guide d'Installation - TP04

Ce guide vous aidera à installer et configurer le projet TP04.

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 16 ou supérieure) - [Télécharger](https://nodejs.org/)
- **npm** (généralement installé avec Node.js)
- **Angular CLI** (optionnel mais recommandé)

Pour installer Angular CLI globalement :
```bash
npm install -g @angular/cli
```

## Installation

### 1. Cloner le Repository

```bash
git clone <votre-repo-github>
cd tp04_nom_prenom
```

### 2. Installation du Backend (API)

```bash
cd api
npm install
```

Configuration de l'environnement (fichier `.env` déjà créé) :
```
PORT=3000
DB_NAME=pollution_db
DB_HOST=localhost
DB_DIALECT=sqlite
DB_STORAGE=./database.sqlite
```

Démarrer le serveur :
```bash
npm start
```

Le serveur démarre sur `http://localhost:3000`

### 3. Installation du Frontend

Ouvrez un nouveau terminal :

```bash
cd Front
npm install
```

Démarrer l'application Angular :
```bash
ng serve
```

ou

```bash
npm start
```

L'application démarre sur `http://localhost:4200`

## Tester l'Application

### 1. Créer un utilisateur

Depuis Postman ou curl :
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean.dupont@email.com",
    "password": "password123"
  }'
```

### 2. Accéder à l'interface web

Ouvrez votre navigateur et allez sur `http://localhost:4200`

Vous devriez voir l'application avec :
- Liste des pollutions
- Formulaire pour ajouter une pollution
- Liste des utilisateurs

## Structure des Ports

- **Backend API** : `http://localhost:3000`
- **Frontend Angular** : `http://localhost:4200`

## Dépannage

### Le serveur backend ne démarre pas
- Vérifiez que le port 3000 n'est pas déjà utilisé
- Vérifiez que toutes les dépendances sont installées (`npm install`)

### Le frontend ne démarre pas
- Vérifiez que le port 4200 n'est pas déjà utilisé
- Supprimez le dossier `node_modules` et réinstallez : `rm -rf node_modules && npm install`
- Vérifiez que Angular CLI est installé : `ng version`

### Erreur CORS
- Assurez-vous que le backend est bien démarré
- Le CORS est déjà configuré dans `api/server.js`

### Erreur de connexion à l'API
- Vérifiez que l'URL de l'API dans les services Angular (`src/app/services/*.service.ts`) est correcte
- Par défaut : `http://localhost:3000/api`

## Prochaines Étapes

1. Créer des utilisateurs via l'API ou Postman
2. Utiliser l'interface web pour créer des pollutions
3. Tester toutes les fonctionnalités CRUD
4. Préparer le déploiement sur Render

## Commandes Utiles

### Backend
```bash
# Démarrer en mode développement (avec nodemon)
npm run dev

# Démarrer en mode production
npm start
```

### Frontend
```bash
# Démarrer le serveur de développement
ng serve

# Compiler pour la production
ng build --configuration production

# Compiler et regarder les changements
ng build --watch
```

## Support

En cas de problème, vérifiez :
1. Les logs du serveur backend
2. La console du navigateur pour les erreurs frontend
3. Les messages d'erreur de la compilation Angular
