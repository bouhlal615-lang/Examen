# Explications simples

## 1. Jenkins et gitlab-ci.yml

Jenkins est un serveur d'intégration continue. Il reçoit un événement (push, merge request ou programmation), lance des tâches, exécute les tests, construit l'application et peut déployer.

On ne remplace pas exactement `gitlab-ci.yml` par Jenkins : le fichier GitLab décrit le pipeline GitLab CI, alors que Jenkins utilise généralement un `Jenkinsfile`. Pour remplacer la logique, on crée un `Jenkinsfile` équivalent à la racine du projet. Jenkins doit être installé/configuré sur un serveur, le dépôt doit être connecté à Jenkins, puis un job Multibranch Pipeline ou Pipeline peut lire le `Jenkinsfile`.

Dans Jenkins, les étapes (install, test, sonarqube, build, deploy) deviennent des `stage`, les commandes deviennent des `steps`, et les déclencheurs sont configurés dans le job ou dans la configuration SCM. Les mots de passe doivent rester dans les identifiants Jenkins, pas dans le dépôt.

## 2. Kubernetes et Dockerfile

Kubernetes est un outil qui organise et fait fonctionner plusieurs conteneurs sur plusieurs machines. Il peut démarrer des conteneurs, les remplacer en cas de panne et répartir le trafic.

Le Dockerfile sert à créer une image Docker. Kubernetes ne remplace pas le Dockerfile : il utilise généralement une image créée à partir du Dockerfile (ou téléchargée depuis un registre) pour démarrer des conteneurs dans des Pods.

## 3. Équivalent Jenkins après un push ou une merge request

Dans GitLab CI, un push ou une merge request peut déclencher le pipeline et un runner exécute les stages. Avec Jenkins, un push ou une merge request déclenche normalement un job Jenkins (via webhook, SCM polling ou l'intégration GitLab). L'agent Jenkins exécute ensuite les stages du `Jenkinsfile`, comme un runner GitLab.

Pour une merge request, il faut une intégration/configuration adaptée (par exemple le plugin GitLab et un job Multibranch ou un job configuré pour les branches/MRs). Pour un push sur `main`, un webhook ou une configuration Git peut lancer le pipeline.

## 7. Docker : commandes les plus utilisées

```text
docker --version
docker build -t nom-image .
docker images
docker run -p 8080:80 nom-image
docker ps
docker ps -a
docker stop nom-ou-id
docker rm nom-ou-id
docker rmi nom-ou-id
docker pull nom-image
docker push nom-image
docker login
docker logs nom-ou-id
docker exec -it nom-ou-id sh
```

- `docker --version` : affiche la version de Docker.
- `docker build -t nom-image .` : construit une image avec le `Dockerfile` du dossier courant.
- `docker images` : liste les images téléchargées ou construites.
- `docker run -p 8080:80 nom-image` : crée et démarre un conteneur; le port 8080 de la machine est relié au port 80 du conteneur.
- `docker ps` : liste les conteneurs en cours d'exécution.
- `docker ps -a` : liste tous les conteneurs, y compris ceux arrêtés.
- `docker stop nom-ou-id` : arrête un conteneur.
- `docker rm nom-ou-id` : supprime un conteneur arrêté.
- `docker rmi nom-ou-id` : supprime une image.
- `docker pull nom-image` : télécharge une image depuis Docker Hub ou un autre registre.
- `docker push nom-image` : envoie une image vers un registre.
- `docker login` : demande les informations de connexion à un registre.
- `docker logs nom-ou-id` : affiche les messages du conteneur.
- `docker exec -it nom-ou-id sh` : ouvre un terminal dans un conteneur Linux en cours d'exécution.

### Image

Une **image** Docker est un modèle prêt à être utilisé. Elle contient les fichiers, les programmes et les informations nécessaires pour démarrer une application. Elle est créée avec `docker build` ou téléchargée avec `docker pull`.

### Conteneur

Un **conteneur** est une instance active (ou arrêtée) créée à partir d'une image. Plusieurs conteneurs peuvent être créés à partir de la même image. Ils sont isolés les uns des autres.

### Docker Hub

**Docker Hub** est un service où les utilisateurs peuvent publier, télécharger et partager des images Docker. C'est un peu une bibliothèque d'images. Pour envoyer une image privée ou personnelle avec `docker push`, il faut se connecter avec `docker login` et avoir les droits sur le dépôt Docker cible.
