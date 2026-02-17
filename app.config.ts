import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'knoux-nexar-v2',
  slug: 'knoux-nexar-v2',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff'
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.knouai.nexar'
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#ffffff'
    },
    package: 'com.knouai.nexar'
  },
  web: {
    favicon: './assets/favicon.png'
  },
  extra: {
    ...config.extra,
    eas: {
      projectId: 'e5304071-f370-414f-af4b-d6d6cbacd757'
    }
  }
});
