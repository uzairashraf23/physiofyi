import { useEffect, useRef } from 'react';

import { useAuth } from '@/lib/auth';
import { fetchRemoteState, pushRemoteState } from '@/lib/cloud';
import { useStore } from '@/lib/store';

const PUSH_DEBOUNCE_MS = 1500;

/**
 * Bridges auth and the local store. On sign-in it pulls the user's cloud
 * state (or migrates existing local data up if the cloud is empty), then
 * pushes local changes back as they happen. Renders nothing.
 *
 * Guest users never sync — their data stays on-device until they sign in.
 */
export function SyncBridge() {
  const { user, configured } = useAuth();
  const { ready, snapshot, replaceAll } = useStore();

  // The user we've completed an initial pull for; gates pushing.
  const pulledFor = useRef<string | null>(null);
  const lastPushed = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pull (or migrate) once per signed-in user.
  useEffect(() => {
    if (!configured || !ready || !user) return;
    if (pulledFor.current === user.id) return;

    let active = true;
    (async () => {
      try {
        const remote = await fetchRemoteState(user.id);
        if (!active) return;
        if (remote) {
          replaceAll(remote);
          lastPushed.current = JSON.stringify(remote);
        } else if (snapshot.profile) {
          // First sign-in with existing on-device data: seed the cloud.
          await pushRemoteState(user.id, snapshot);
          lastPushed.current = JSON.stringify(snapshot);
        }
        pulledFor.current = user.id;
      } catch {
        // Offline or transient error — try again on the next state change.
      }
    })();

    return () => {
      active = false;
    };
  }, [configured, ready, user, snapshot, replaceAll]);

  // Push local changes (debounced) once the initial pull is done.
  useEffect(() => {
    if (!configured || !user || pulledFor.current !== user.id) return;
    const serialized = JSON.stringify(snapshot);
    if (serialized === lastPushed.current) return;

    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      pushRemoteState(user.id, snapshot)
        .then(() => {
          lastPushed.current = serialized;
        })
        .catch(() => {});
    }, PUSH_DEBOUNCE_MS);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [configured, user, snapshot]);

  // Forget sync bookkeeping on sign-out so the next user starts clean.
  useEffect(() => {
    if (!user) {
      pulledFor.current = null;
      lastPushed.current = null;
    }
  }, [user]);

  return null;
}
