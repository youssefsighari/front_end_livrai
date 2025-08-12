# === 1. Image de base ===
FROM ubuntu:20.04

# === 2. Variables d’environnement ===
ENV DEBIAN_FRONTEND=noninteractive \
    ANDROID_SDK_ROOT=/opt/android-sdk \
    PATH=$PATH:/opt/android-sdk/cmdline-tools/latest/bin:/opt/android-sdk/platform-tools \
    JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64

# === 3. Installer Java, git, wget, unzip, curl ===
RUN apt-get update \
 && apt-get install -y --no-install-recommends openjdk-17-jdk wget unzip git curl ca-certificates  \
 && rm -rf /var/lib/apt/lists/*

# === 4. Installer Node.js & React Native CLI ===
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
 && apt-get update \
 && apt-get install -y nodejs \
 && npm install -g yarn react-native-cli \
 && rm -rf /var/lib/apt/lists/*

# === 5. Installer Android SDK Command-line Tools ===
RUN mkdir -p /opt/android-sdk/cmdline-tools \
 && cd /opt/android-sdk/cmdline-tools \
 && wget --quiet https://dl.google.com/android/repository/commandlinetools-linux-9123335_latest.zip -O tools.zip \
 && unzip tools.zip \
 && mv cmdline-tools latest \
 && rm tools.zip

# === 6. Licences & plateformes Android (33 + 30.0.3) ===
RUN yes | sdkmanager --sdk_root=${ANDROID_SDK_ROOT} --licenses \
 && sdkmanager --sdk_root=${ANDROID_SDK_ROOT} \
      "platform-tools" \
      "platforms;android-33" \
      "build-tools;30.0.3"



# === 7. Créer un user non-root ===
RUN useradd -m developer
# Rendre tout le SDK écrivable par 'developer'
RUN chown -R developer:developer ${ANDROID_SDK_ROOT}
USER developer
WORKDIR /home/developer/app

# === 8. Déps JS ===
COPY --chown=developer:developer package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

# === 9. Copier tout le code (incl. android/) ===
COPY --chown=developer:developer . .

# === 10. Rendre gradlew exécutable ===
RUN chmod +x android/gradlew

# === 10 bis. Réduire mémoire Gradle & désactiver daemon ===
RUN printf "\norg.gradle.jvmargs=-Xms256m -Xmx1024m -Dfile.encoding=UTF-8\norg.gradle.daemon=false\norg.gradle.parallel=false\n" \
    >> android/gradle.properties

# === 11. Ports Metro & ADB ===
EXPOSE 8081 5554 5555

# === 12. Commande par défaut ===
# Démarre Metro JS
CMD ["yarn", "start"]
