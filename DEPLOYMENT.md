# Guide de Déploiement sur Render - TP04

Ce guide explique comment déployer votre application TP04 sur Render.

## Prérequis

1. Un compte GitHub avec votre repository `tp04_nom_prenom` (public)
2. Un compte sur [Render](https://render.com) (gratuit)

## Partie 1 : Déploiement du Backend (API)

### Étape 1 : Créer un Web Service

1. Connectez-vous à [Render](https://render.com)
2. Cliquez sur **"New +"** → **"Web Service"**
3. Connectez votre repository GitHub `tp04_nom_prenom`

### Étape 2 : Configuration du Service Backend

Remplissez les informations suivantes :

- **Name** : `tp04-pollution-api` (ou un nom de votre choix)
- **Region** : Choisissez la région la plus proche (Europe - Frankfurt)
- **Branch** : `main`
- **Root Directory** : `api`
- **Runtime** : `Node`
- **Build Command** : `npm install`
- **Start Command** : `npm start`
- **Instance Type** : `Free`

### Étape 3 : Variables d'Environnement (Optionnel)

Dans la section "Environment Variables", vous pouvez ajouter :

```
PORT=3000
DB_DIALECT=sqlite
DB_STORAGE=./database.sqlite
```

> Note : Render définit automatiquement `PORT`, donc ces variables sont optionnelles pour SQLite.

### Étape 4 : Déployer

1. Cliquez sur **"Create Web Service"**
2. Render va automatiquement :
   - Cloner votre repository
   - Installer les dépendances
   - Démarrer le serveur
3. Une fois le déploiement terminé, notez l'URL de votre API (ex: `https://tp04-pollution-api.onrender.com`)

### Étape 5 : Tester l'API

Testez votre API avec curl ou Postman :

```bash
curl https://votre-api.onrender.com/api/users
```

## Partie 2 : Déploiement du Frontend (Angular)

### Étape 1 : Mettre à Jour l'URL de l'API

Avant de déployer le frontend, vous devez mettre à jour l'URL de l'API dans vos services Angular.

Modifiez les fichiers suivants :
- `Front/src/app/services/user.service.ts`
- `Front/src/app/services/pollution.service.ts`

Remplacez :
```typescript
private apiUrl = 'http://localhost:3000/api/users';
```

Par :
```typescript
private apiUrl = 'https://votre-api.onrender.com/api/users';
```

**OU** créez un fichier d'environnement :

`Front/src/environments/environment.prod.ts` :
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://votre-api.onrender.com/api'
};
```

Et utilisez-le dans vos services :
```typescript
import { environment } from '../../environments/environment';
// ...
private apiUrl = `${environment.apiUrl}/users`;
```

### Étape 2 : Commit et Push

```bash
git add .
git commit -m "Update API URL for production"
git push origin main
```

### Étape 3 : Créer un Static Site

1. Sur Render, cliquez sur **"New +"** → **"Static Site"**
2. Connectez le même repository GitHub

### Étape 4 : Configuration du Static Site

- **Name** : `tp04-pollution-front`
- **Branch** : `main`
- **Root Directory** : `Front`
- **Build Command** : `npm install && npm run build`
- **Publish Directory** : `dist/tp04-pollution-front`

### Étape 5 : Déployer

1. Cliquez sur **"Create Static Site"**
2. Render va compiler votre application Angular
3. Une fois terminé, vous recevrez une URL (ex: `https://tp04-pollution-front.onrender.com`)

## Partie 3 : Configuration CORS (Si nécessaire)

Si vous rencontrez des erreurs CORS, assurez-vous que votre backend accepte les requêtes de votre frontend.

Dans `api/server.js`, vérifiez que CORS est bien configuré :

```javascript
const cors = require('cors');

// Option 1 : Accepter toutes les origines (développement)
app.use(cors());

// Option 2 : Accepter uniquement votre frontend (production)
app.use(cors({
  origin: 'https://tp04-pollution-front.onrender.com'
}));
```

## Partie 4 : Peupler la Base de Données

Pour ajouter des données de test à votre application déployée :

### Option 1 : Via l'Interface Web
Utilisez l'interface Angular pour créer des utilisateurs et des pollutions.

### Option 2 : Via l'API directement
Utilisez Postman ou curl pour envoyer des requêtes POST à votre API déployée.

Exemple :
```bash
curl -X POST https://votre-api.onrender.com/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean.dupont@email.com",
    "password": "password123"
  }'
```

## Vérification Finale

### Backend
- ✅ L'API répond sur `https://votre-api.onrender.com`
- ✅ `/api/users` retourne une liste (vide ou avec données)
- ✅ `/api/pollutions` retourne une liste (vide ou avec données)

### Frontend
- ✅ Le site s'affiche sur `https://votre-frontend.onrender.com`
- ✅ La liste des pollutions se charge
- ✅ On peut créer des utilisateurs et des pollutions
- ✅ Les opérations CRUD fonctionnent

## Soumission du TP

### Par email

**Objet** : `tp04 – NOM – Prenom`

**Contenu** :
```
Bonjour,

Voici mon travail pour le TP04 :

Repository GitHub : https://github.com/votre-username/tp04_nom_prenom

URLs de l'application déployée :
- Backend API : https://votre-api.onrender.com
- Frontend : https://votre-frontend.onrender.com

Cordialement,
Prénom NOM
```

## Dépannage

### Le service se met en veille (Free Plan)
Les services gratuits Render se mettent en veille après 15 minutes d'inactivité. Le premier chargement peut prendre 30-60 secondes.

### Erreurs de build
- Vérifiez les logs dans Render Dashboard
- Assurez-vous que tous les fichiers sont bien commitées
- Vérifiez que le `Root Directory` est correct

### Base de données vide après redémarrage
Avec SQLite et le plan gratuit, la base peut être réinitialisée. Pour une production réelle, utilisez PostgreSQL.

### CORS Errors
- Vérifiez la configuration CORS dans `server.js`
- Assurez-vous que l'URL du frontend est autorisée

## Notes Importantes

1. **Plan Gratuit** :
   - Le service se met en veille après inactivité
   - 750 heures/mois de runtime
   - Pas de carte bancaire requise

2. **Base de données** :
   - SQLite stocke les données localement
   - Pour une vraie production, migrez vers PostgreSQL

3. **Performance** :
   - Premier chargement lent (service en veille)
   - Les chargements suivants sont rapides

## Ressources

- [Documentation Render](https://render.com/docs)
- [Render Community](https://community.render.com)
- [GitHub Docs](https://docs.github.com)
