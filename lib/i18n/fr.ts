/**
 * French (Français) Translations
 * Complete translation file for French language support
 */

export const fr = {
  // Common/Global
  common: {
    ok: "D'accord",
    cancel: "Annuler",
    save: "Enregistrer",
    delete: "Supprimer",
    edit: "Modifier",
    back: "Retour",
    next: "Suivant",
    loading: "Chargement...",
    error: "Erreur",
    success: "Succès",
  },

  // Home Screen
  home: {
    title: "Bienvenue",
    subtitle: "Votre application de capture et d'édition multimédia",
    recordings: "Enregistrements",
    storage: "Stockage",
    services: "Services",
  },

  // Screen Recording
  screenRecording: {
    title: "Enregistrement d'écran",
    subtitle: "Capturez votre écran avec audio",
    duration: "Durée",
    fileSize: "Taille du fichier",
    resolution: "Résolution",
    frameRate: "Fréquence d'images",
    includeAudio: "Inclure l'audio",
    settings: "Paramètres",
    startRecording: "Commencer l'enregistrement",
    stopRecording: "Arrêter l'enregistrement",
  },

  // Audio Recording
  audioRecording: {
    title: "Enregistrement audio",
    subtitle: "Enregistrez un audio de haute qualité",
    duration: "Durée",
    audioLevel: "Niveau audio",
    fileSize: "Taille du fichier",
    audioSource: "Source audio",
    microphone: "Microphone",
    system: "Système",
    both: "Les deux",
    noiseReduction: "Réduction du bruit",
    normalization: "Normalisation",
    startRecording: "Commencer l'enregistrement",
    stopRecording: "Arrêter l'enregistrement",
    settings: "Paramètres",
  },

  // Video Editing
  videoEditing: {
    title: "Édition vidéo",
    subtitle: "Modifiez et améliorez vos vidéos",
    colorCorrection: "Correction des couleurs",
    brightness: "Luminosité",
    contrast: "Contraste",
    saturation: "Saturation",
    speedControl: "Contrôle de la vitesse",
    transition: "Transition",
    fade: "Fondu",
    slide: "Glissement",
    dissolve: "Dissolution",
    none: "Aucun",
    exportQuality: "Qualité d'exportation",
    low: "Basse",
    medium: "Moyenne",
    high: "Haute",
    "4k": "4K",
    applyColorCorrection: "Appliquer la correction des couleurs",
    exportVideo: "Exporter la vidéo",
    processing: "Traitement...",
  },

  // Cloud Sync
  cloudSync: {
    title: "Synchronisation cloud",
    subtitle: "Sauvegardez vos fichiers dans le cloud",
    syncStatus: "État de la synchronisation",
    syncing: "Synchronisation...",
    ready: "Prêt",
    lastSync: "Dernière synchronisation",
    never: "Jamais",
    storageUsed: "Stockage utilisé",
    filesSynced: "Fichiers synchronisés",
    encryption: "Chiffrement",
    enabled: "Activé",
    disabled: "Désactivé",
    settings: "Paramètres",
    autoSync: "Synchronisation automatique",
    syncInterval: "Intervalle de synchronisation",
    syncNow: "Synchroniser maintenant",
    info: "Vos fichiers sont automatiquement chiffrés et sauvegardés dans le cloud.",
  },

  // Settings
  settings: {
    title: "Paramètres",
    subtitle: "Personnalisez votre expérience",
    language: "Langue",
    english: "English",
    arabic: "العربية",
    french: "Français",
    display: "Affichage",
    darkMode: "Mode sombre",
    notifications: "Notifications",
    enableNotifications: "Activer les notifications",
    recording: "Enregistrement",
    autoBackup: "Sauvegarde automatique",
    highQualityDefault: "Qualité élevée par défaut",
    storage: "Stockage",
    usedSpace: "Espace utilisé",
    available: "Disponible",
    about: "À propos",
    appName: "Nom de l'application",
    version: "Version",
    developer: "Développeur",
    clearCache: "Effacer le cache",
    resetSettings: "Réinitialiser les paramètres",
  },

  // Developer Screen
  developer: {
    title: "Développeur",
    subtitle: "Rencontrez le créateur",
    name: "Sadek Elgazar",
    role: "Développeur intelligent",
    location: "Abu Dhabi, Émirats arabes unis",
    device: "Appareil",
    description: "Développeur intelligent avec une touche artistique. Combine la programmation, l'automatisation, l'IA, la cybersécurité et la conception UX/UI moderne avec l'expression créative.",
    coreSkills: "Compétences principales",
    skills: [
      "Automatisation PowerShell",
      "Développement GUI",
      "Intégration de l'intelligence artificielle",
      "Outils de cybersécurité",
      "Optimisation du système",
      "Optimisation des performances",
      "Architecture de codage adaptative",
      "Conception d'interface moderne",
    ],
    signatureStyle: "Style de signature",
    styles: ["Premium", "Organisé", "Conscient de la performance", "Propre", "Créatif"],
    connectWithMe: "Connectez-vous avec moi",
    socialLinks: {
      twitter: "Twitter",
      facebook: "Facebook",
      pinterest: "Pinterest",
      tiktok: "TikTok",
      snapchat: "Snapchat",
      whatsapp: "WhatsApp",
    },
    email: "contact@knoux.io",
  },

  // Streaming
  streaming: {
    title: "Diffusion en direct",
    subtitle: "Diffusez en direct sur YouTube, Twitch ou Facebook",
    status: "État du flux",
    duration: "Durée du flux",
    viewers: "Nombre de spectateurs",
    uploadSpeed: "Vitesse de téléchargement",
    quality: "Qualité",
    startStream: "Démarrer le flux",
    stopStream: "Arrêter le flux",
    connecting: "Connexion en cours...",
    pause: "Pause",
    resume: "Reprendre",
  },

  // Tab Navigation
  tabs: {
    home: "Accueil",
    recording: "Enregistrement",
    audio: "Audio",
    edit: "Édition",
    cloud: "Cloud",
    streaming: "Diffusion",
    settings: "Paramètres",
    developer: "Développeur",
  },

  // Messages
  messages: {
    recordingStarted: "Enregistrement commencé",
    recordingStopped: "Enregistrement arrêté",
    recordingFailed: "Échec de l'enregistrement",
    syncStarted: "Synchronisation commencée",
    syncCompleted: "Synchronisation terminée",
    syncFailed: "Échec de la synchronisation",
    settingsSaved: "Paramètres enregistrés",
    languageChanged: "Langue modifiée",
    streamStarted: "Flux commencé",
    streamStopped: "Flux arrêté",
    streamError: "Erreur de flux",
  },
};
