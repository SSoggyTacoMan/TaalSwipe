import * as Sentry from '@sentry/react-native';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const DSN =
  process.env.EXPO_PUBLIC_SENTRY_DSN ||
  'https://b66506312133f67fcc0366e05481e7fe@o4512544192856064.ingest.de.sentry.io/4512621608894544';

export function initSentry(): void {
  if (!DSN) return;

  const environment =
    process.env.EXPO_PUBLIC_SENTRY_ENVIRONMENT || (__DEV__ ? 'development' : 'production');
  const version = Constants.expoConfig?.version ?? '1.0.0';
  const native = Platform.OS !== 'web';

  Sentry.init({
    dsn: DSN,
    environment,
    release: `taalswipe@${version}`,
    sendDefaultPii: false,
    tracesSampleRate: environment === 'production' ? 0.1 : 1.0,
    enableLogs: true,
    integrations: native ? [Sentry.mobileReplayIntegration()] : [],
    replaysSessionSampleRate: native ? 0.1 : 0,
    replaysOnErrorSampleRate: native ? 1.0 : 0,
  });
}
