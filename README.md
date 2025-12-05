# TP04 - Gestion des Pollutions

Application complète de gestion des pollutions avec une API REST Node.js et un frontend Angular.

## Structure du Projet

```
TP4/
├── api/              # Backend Node.js + Express + Sequelize
└── Front/            # Frontend Angular
```

## Technologies Utilisées

### Backend (api/)
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Sequelize** - ORM pour la gestion de la base de données
- **SQLite** - Base de données (développement)
- **CORS** - Gestion des requêtes cross-origin

### Frontend (Front/)
- **Angular 17** - Framework frontend
- **TypeScript** - Langage de programmation
- **RxJS** - Programmation réactive
- **HttpClient** - Communication avec l'API

## Installation et Démarrage

### 1. Backend (API)

```bash
cd api
npm install
npm start
```

L'API sera disponible sur `http://localhost:3000`

**Mode développement avec auto-reload:**
```bash
npm run dev
```

### 2. Frontend (Angular)

```bash
cd Front
npm install
ng serve
```

L'application sera disponible sur `http://localhost:4200`

## Fonctionnalités

### API REST Endpoints

#### Utilisateurs
- `POST /api/users` - Créer un utilisateur
- `GET /api/users` - Liste des utilisateurs
- `GET /api/users/:id` - Détails d'un utilisateur
- `POST /api/users/login` - Authentification (fictive)

#### Pollutions
- `GET /api/pollutions` - Lister toutes les pollutions
- `GET /api/pollutions/:id` - Détails d'une pollution
- `POST /api/pollutions` - Ajouter une pollution
- `PUT /api/pollutions/:id` - Modifier une pollution
- `DELETE /api/pollutions/:id` - Supprimer une pollution

### Services Angular

#### UserService
- `createUser(user)` - Créer un utilisateur
- `getUsers()` - Obtenir tous les utilisateurs
- `getUserById(id)` - Obtenir un utilisateur par ID
- `login(email, password)` - Authentification

#### PollutionService
- `getAllPollutions()` - Obtenir toutes les pollutions
- `getPollutionById(id)` - Obtenir une pollution par ID
- `createPollution(pollution)` - Créer une pollution
- `updatePollution(id, pollution)` - Mettre à jour une pollution
- `deletePollution(id)` - Supprimer une pollution

### Composants Angular

1. **PollutionListComponent** - Liste toutes les pollutions avec possibilité de supprimer
2. **PollutionFormComponent** - Formulaire pour créer/modifier une pollution
3. **UserListComponent** - Liste tous les utilisateurs

## Modèles de Données

### User
```typescript
{
  id: number
  nom: string
  prenom: string
  email: string
  password: string
  createdAt: Date
  updatedAt: Date
}
```

### Pollution
```typescript
{
  id: number
  titre: string
  description: string
  type: string  // 'eau', 'air', 'sol', 'déchet', 'bruit', 'autre'
  localisation: string
  latitude?: number
  longitude?: number
  statut: string  // 'signalée', 'en cours', 'résolue'
  userId: number
  createdAt: Date
  updatedAt: Date
}
```

## Exemples d'Utilisation

### Créer un utilisateur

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

### Créer une pollution

```bash
curl -X POST http://localhost:3000/api/pollutions \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Déversement de déchets",
    "description": "Déchets plastiques dans la rivière",
    "type": "eau",
    "localisation": "Rivière Seine, Paris",
    "latitude": 48.8566,
    "longitude": 2.3522,
    "statut": "signalée",
    "userId": 1
  }'
```

### Obtenir toutes les pollutions

```bash
curl http://localhost:3000/api/pollutions
```

## Configuration pour le Déploiement sur Render

### Backend
1. Créer un nouveau Web Service sur Render
2. Connecter votre repository GitHub
3. Configurer:
   - **Root Directory:** `api`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Ajouter les variables d'environnement si nécessaire

### Frontend
1. Créer un nouveau Static Site sur Render
2. Configurer:
   - **Root Directory:** `Front`
   - **Build Command:** `npm install && ng build`
   - **Publish Directory:** `dist/tp04-pollution-front`
3. Mettre à jour l'URL de l'API dans les services Angular

## Développement

### Prérequis
- Node.js (v16 ou supérieur)
- npm (v8 ou supérieur)
- Angular CLI (`npm install -g @angular/cli`)

### Structure des Dossiers

#### Backend (api/)
```
api/
├── config/
│   └── database.js         # Configuration Sequelize
├── models/
│   ├── User.js             # Modèle User
│   └── Pollution.js        # Modèle Pollution
├── routes/
│   ├── users.js            # Routes utilisateurs
│   └── pollutions.js       # Routes pollutions
├── controllers/
│   ├── userController.js   # Contrôleurs utilisateurs
│   └── pollutionController.js  # Contrôleurs pollutions
├── server.js               # Point d'entrée
├── package.json
└── .env
```

#### Frontend (Front/)
```
Front/
└── src/
    └── app/
        ├── models/
        │   ├── user.model.ts
        │   └── pollution.model.ts
        ├── services/
        │   ├── user.service.ts
        │   └── pollution.service.ts
        └── components/
            ├── pollution-list/
            ├── pollution-form/
            └── user-list/
```

## Auteur

TP04 - CNAM - Développement Web

## Licence

Ce projet est destiné à un usage éducatif.
