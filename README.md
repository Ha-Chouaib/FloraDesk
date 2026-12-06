#  FloraDesk

Application web de gestion d'inventaire pour une pépinière, avec météo intégrée pour aider à planifier l'arrosage.

> Projet réalisé dans le cadre de la formation Simplon.

##  Contexte

Dans une pépinière, le suivi du stock se fait souvent à la main : erreurs, ruptures de stock, valeur du stock inconnue, et arrosage décidé sans tenir compte de la météo.
**FloraDesk** centralise le stock des plantes et affiche la météo locale pour mieux organiser l'entretien.

##  Fonctionnalités

- **Tableau de bord** : 4 indicateurs (références, unités en stock, valeur du stock en MAD, stock critique)
- **Gestion des plantes (CRUD)** : ajouter, modifier, supprimer, avec formulaire validé
- **Stock critique** : badge rouge dès 5 unités ou moins, et filtre dédié
- **Recherche et filtres** : par nom, catégorie et type d'arrosage
- **Tri** : par nom, prix ou quantité (croissant / décroissant)
- **Pagination** : taille de page au choix
- **Météo** : villes du Maroc ou position GPS (température, humidité, vent, pluie)

##  Technologies

| Rôle | Outil |
|---|---|
| Interface | React + Vite |
| Navigation | React Router |
| Langage | TypeScript |
| Style | Tailwind CSS |
| Requêtes HTTP | Axios |
| Alertes / confirmations | SweetAlert2 |
| API simulée (plantes) | json-server |
| Météo | [Open-Meteo](https://open-meteo.com/) (gratuit, sans clé) |

##  Architecture

Le code est organisé en couches, chacune avec un seul rôle :

```
src/
├── FetchData/   # Accès aux données : Axios (plantes, météo, villes)
├── BL/          # Logique métier : règles et validation
├── PL/          # Interface : pages, composants, hooks, contextes
│   ├── Pages/        Dashboard, PlantsPage
│   ├── Components/   Navbar, Plants, Weather, dashboard
│   ├── CustomHooks/
│   ├── Context/
│   └── Validation/
├── Types/       # Types TypeScript (Plant, météo, ville)
├── App.tsx      # Routes : "/" (Dashboard) et "/Plants"
└── main.tsx
```

##  Gestion des données

- Les **plantes** sont servies par une API REST simulée avec **json-server** sur `http://localhost:3001` (GET, POST, PUT, DELETE).
- Les **KPI** du tableau de bord sont lus depuis `http://localhost:3002/api/dashboard/kpis`.
- La **météo** : la ville choisie est convertie en coordonnées (liste de villes du Maroc), puis envoyée à l'API Open-Meteo.

### Modèle d'une plante

```json
{
  "id": "1",
  "name": "Basilic",
  "scientificName": "Ocimum basilicum",
  "category": "Aromatique",
  "exposition": "Plein soleil",
  "watering": "Modéré",
  "quantity": 12,
  "price": 25,
  "image": "https://..."
}
```

- `category` : Aromatique, Plante d'intérieur, Arbre fruitier, Succulente
- `watering` : Fréquent, Modéré, Faible

##  Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/Ha-Chouaib/FloraDesk.git
cd FloraDesk

# 2. Installer les dépendances
npm install

# 3. Lancer l'API simulée (port 3001)
npx json-server --watch db.json --port 3001

# 4. Lancer l'application (dans un autre terminal)
npm run dev
```

Ouvrir ensuite l'adresse affichée par Vite (en général `http://localhost:5173`).

>  Le service des KPI (port 3002) doit aussi être démarré pour que le tableau de bord affiche ses indicateurs.

##  Améliorations prévues

- Conseils d'arrosage dynamiques selon la météo
- Mise en ligne de l'application

##  Auteur

**Chouaib** — [GitHub](https://github.com/Ha-Chouaib)
