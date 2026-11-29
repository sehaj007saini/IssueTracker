import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

export const initSentry = () => {
  // Only initialize in production or when DSN is available
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  
  if (dsn && import.meta.env.PROD) {
    Sentry.init({
      dsn,
      integrations: [
        new BrowserTracing(),
        new Sentry.Replay({
          maskAllText: false,
          blockAllMedia: false,
        }),
      ],
      
      // Performance Monitoring
      tracesSampleRate: 1.0, // Capture 100% of transactions in production
      
      // Session Replay
      replaysSessionSampleRate: 0.1, // 10% of sessions
      replaysOnErrorSampleRate: 1.0, // 100% when errors occur
      
      // Environment
      environment: import.meta.env.MODE,
      
      // Release tracking
      release: `local-problems-os@${import.meta.env.VITE_APP_VERSION || '1.0.0'}`,
      
      // Set context
      beforeSend(event, hint) {
        // Filter out development errors
        if (import.meta.env.DEV) {
          return null;
        }
        return event;
      },
      
      // Ignore common errors
      ignoreErrors: [
        'Non-Error promise rejection captured',
        'ResizeObserver loop limit exceeded',
        'Network request failed',
      ],
    });

    // Set user context (after authentication)
    export const setSentryUser = (user: { id: string; email?: string; name?: string }) => {
      Sentry.setUser({
        id: user.id,
        email: user.email,
        username: user.name,
      });
    };

    // Clear user context (on logout)
    export const clearSentryUser = () => {
      Sentry.setUser(null);
    };
  }
};

// Export Sentry for manual error logging
export { Sentry };
