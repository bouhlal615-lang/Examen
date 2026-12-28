pipeline {
  agent any

  stages {
    stage('install') {
      steps {
        sh 'npm ci'
      }
    }

    stage('test') {
      steps {
        sh 'npm test'
      }
    }

    stage('sonarqube') {
      steps {
        withCredentials([string(credentialsId: 'sonar-token', variable: 'SONAR_TOKEN')]) {
          sh 'npx sonar-scanner -Dsonar.host.url="$SONAR_HOST_URL" -Dsonar.token="$SONAR_TOKEN"'
        }
      }
    }

    stage('build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('deploy') {
      when {
        branch 'main'
      }
      steps {
        withCredentials([
          usernamePassword(credentialsId: 'docker-registry', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASSWORD')
        ]) {
          sh 'docker build -t "$DEPLOY_IMAGE" .'
          sh 'echo "$DOCKER_PASSWORD" | docker login -u "$DOCKER_USER" --password-stdin "$DOCKER_REGISTRY"'
          sh 'docker push "$DEPLOY_IMAGE"'
        }
      }
    }
  }
}
