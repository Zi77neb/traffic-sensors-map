# 🚦 TrafficIQ - Smart Traffic Sensors Map

📌 Description

TrafficIQ est une application web interactive permettant de visualiser et analyser des capteurs de trafic sur une carte dynamique.

Les données sont extraites depuis un fichier Excel, stockées dans MongoDB (via Docker), puis affichées sur une interface moderne utilisant Leaflet.
🧠 Fonctionnalités principales

### 🗺️ Visualisation cartographique
- Affichage des capteurs en temps réel
- Popups détaillés (ID, freeway, direction, statut, coordonnées)
- Icônes dynamiques selon le statut

### 🛣️ Routes intelligentes
- Regroupement des capteurs par freeway et direction
- Dessin automatique des routes
- Activation/désactivation via bouton

### 🔍 Recherche & filtres
- Recherche en temps réel (ID, freeway, direction)
- Filtrage par direction (N, S, E, W)
- Interface interactive

### 📊 Dashboard
- Nombre total de capteurs
- Nombre d’autoroutes surveillées
- Nombre de capteurs actifs

### 🎨 Interface moderne
- Dark mode
- Sidebar interactive
- Animations fluides
- Toast notifications
- UI professionnelle (type dashboard)

### ⚙️ Fonctions supplémentaires
- Export JSON des données
- Mode démo si backend indisponible
- Bouton refresh
- Centrage automatique sur les capteurs

---

## 🛠️ Technologies utilisées

- Node.js
- MongoDB (Docker)
- Leaflet.js
- HTML / CSS / JavaScript

---

## 📥 Pipeline de données
