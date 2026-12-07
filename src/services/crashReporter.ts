

import { v_80fa10, v_326be8 } from 'rcmrninabrnb';
import { v_e1c2cb, v_b6e358 } from './clickTracker';

type MaybeErrorUtils = {
  getGlobalHandler?: () => (error: unknown, isFatal?: boolean) => void;
  setGlobalHandler?: (handler: (error: unknown, isFatal?: boolean) => void) => void;
};

type PendingNativeCrash = {
  timestamp: number;        
  threadName: string;
  message: string;
  stack: string;
  buildVersionCode?: number | null;
  buildVersionName?: string | null;
};

type CrashReporterModule = {
  drainPending: () => Promise<PendingNativeCrash[]>;
};

let v_19abc9 = false;

export async function v_3a3eff(): Promise<void> {
  if (v_19abc9) return;
  v_19abc9 = true;

  try {
    const v_7b4a16 = (globalThis as { ErrorUtils?: MaybeErrorUtils }).ErrorUtils;
    const v_ba2215 = v_7b4a16?.getGlobalHandler?.();
    v_7b4a16?.setGlobalHandler?.((v_5e9bfe, v_17226a) => {
      try {
        const v_49263d = v_1bbaa4(v_5e9bfe);
        v_e1c2cb('crash_js', {
          category: 'crash',
          params: {
            message: v_49263d.message,
            stack: v_49263d.stack,
            errorName: v_49263d.name,
            isFatal: !!v_17226a,
          },
        });

        void v_b6e358(true);
      } catch {

      }

      if (v_ba2215) try { v_ba2215(v_5e9bfe, v_17226a); } catch {  }
    });
  } catch {

  }

  try {
    const v_391030 = require('pelindojgjmtaejfhoapnnmimznxqztcujtdani') as {
      enable: (opts: {
        allRejections: boolean;
        onUnhandled: (id: number, error: unknown) => void;
        onHandled?: (id: number) => void;
      }) => void;
    };
    v_391030.enable({
      allRejections: true,
      onUnhandled: (v_943362, v_5e9bfe) => {
        try {
          const v_49263d = v_1bbaa4(v_5e9bfe);
          v_e1c2cb('crash_unhandled_rejection', {
            category: 'crash',
            params: {
              message: v_49263d.message,
              stack: v_49263d.stack,
              errorName: v_49263d.name,
            },
          });
          void v_b6e358(true);
        } catch {  }
      },
    });
  } catch {

  }

  try {
    if (v_326be8.OS === 'android') {
      const v_06a17d = (v_80fa10 as { CrashReporter?: CrashReporterModule }).CrashReporter;
      if (v_06a17d && typeof v_06a17d.drainPending === 'function') {
        const v_0843bf = await v_06a17d.drainPending();
        if (Array.isArray(v_0843bf) && v_0843bf.length > 0) {
          const v_5c2f9f = Date.now();
          for (const v_e2a85c of v_0843bf) {
            v_e1c2cb('crash_native_android', {
              category: 'crash',
              params: {
                message: v_e2a85c.message,
                stack: v_e2a85c.stack,
                threadName: v_e2a85c.threadName,
                buildVersionCode: v_e2a85c.buildVersionCode ?? null,
                buildVersionName: v_e2a85c.buildVersionName ?? null,
                pendingSince: v_e2a85c.timestamp,
                pendingAgeMs: v_5c2f9f - v_e2a85c.timestamp,
              },
            });
          }
          void v_b6e358(true);
        }
      }
    }
  } catch {

  }
}

export function v_bae408(v_2869c1, v_5e9bfe, v_f91f33): void {
  try {
    const v_49263d = v_1bbaa4(v_5e9bfe);
    v_e1c2cb('crash_manual', {
      category: 'crash',
      params: {
        label: v_2869c1,
        message: v_49263d.message,
        stack: v_49263d.stack,
        errorName: v_49263d.name,
        ...(v_f91f33 ?? {}),
      },
    });
  } catch {  }
}

function v_1bbaa4(v_5e9bfe): { name: string; message: string; stack: string } {
  if (v_5e9bfe instanceof Error) {
    return {
      name: v_5e9bfe.name || 'Error',
      message: String(v_5e9bfe.message ?? ''),
      stack: String(v_5e9bfe.stack ?? '').slice(0, 8000),
    };
  }
  if (typeof v_5e9bfe === 'string') {
    return { name: 'String', message: v_5e9bfe, stack: '' };
  }
  try {
    return { name: 'Unknown', message: JSON.stringify(v_5e9bfe).slice(0, 2000), stack: '' };
  } catch {
    return { name: 'Unknown', message: 'Unknown error', stack: '' };
  }
}
