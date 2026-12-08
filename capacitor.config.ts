import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.englishmasteryai.app',
  appName: 'English Mastery AI',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
