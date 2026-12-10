import type { PostHog } from 'posthog-js';
import { defaultStorage } from './storage';

const IGNORE_STORAGE_KEY = 'cy-telemetry-ignore';
const DOUBLE_CLICK_DEBOUNCE_MS = 900;

export type TelemetryEventName =
  | 'page_viewed'
  | 'contact_action'
  | 'project_opened'
  | 'project_link_copied'
  | 'project_external_clicked'
  | 'console_power_on'
  | 'cartridge_inserted'
  | 'secret_unlocked';

export type TelemetryProps = Record<string, string | number | boolean | undefined>;

let client: Pick<PostHog, 'capture' | 'opt_out_capturing' | 'opt_in_capturing'> | null = null;
let pendingQueue: Array<{ event: TelemetryEventName; props?: TelemetryProps }> = [];
let isBooting = false;
const lastSentBySignature = new Map<string, number>();

export function isTelemetryIgnored(): boolean {
  return defaultStorage.getItem(IGNORE_STORAGE_KEY) === '1';
}

export function setTelemetryIgnored(ignored: boolean): void {
  defaultStorage.setItem(IGNORE_STORAGE_KEY, ignored ? '1' : '0');
  if (ignored) {
    pendingQueue = [];
  }
  if (client) {
    try {
      if (ignored) {
        client.opt_out_capturing();
      } else {
        client.opt_in_capturing();
      }
    } catch {
      // Ignore if blocked by adblocker
    }
  }
}

function isLocalhost(): boolean {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

export function initTelemetry(): boolean {
  if (client || isBooting) return true;
  if (!import.meta.env.PROD || isLocalhost() || isTelemetryIgnored()) {
    return false;
  }

  const key = (import.meta.env.VITE_POSTHOG_KEY as string | undefined)?.trim();
  if (!key) return false;

  const configuredHost =
    (import.meta.env.VITE_POSTHOG_HOST as string | undefined)?.trim() ||
    'https://us.i.posthog.com';
  const uiHost = configuredHost.includes('eu.')
    ? 'https://eu.posthog.com'
    : 'https://us.posthog.com';

  isBooting = true;
  import('posthog-js')
    .then(({ default: posthog }) => {
      if (isTelemetryIgnored()) return;
      posthog.init(key, {
        api_host: '/ingest',
        ui_host: uiHost,
        person_profiles: 'identified_only',
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: true,
      });
      client = posthog;
      for (const item of pendingQueue) {
        posthog.capture(item.event, item.props);
      }
      pendingQueue = [];
    })
    .catch(() => {
      pendingQueue = [];
    })
    .finally(() => {
      isBooting = false;
    });

  return true;
}

export function trackEvent(
  event: TelemetryEventName,
  props?: TelemetryProps,
  nowMs = Date.now()
): boolean {
  if ((!client && !isBooting) || isTelemetryIgnored()) return false;

  const signature = `${event}:${props ? JSON.stringify(props) : ''}`;
  const prev = lastSentBySignature.get(signature);
  if (prev !== undefined && nowMs - prev < DOUBLE_CLICK_DEBOUNCE_MS) {
    return false;
  }
  lastSentBySignature.set(signature, nowMs);

  if (!client) {
    if (pendingQueue.length < 25) {
      pendingQueue.push({ event, props });
    }
    return true;
  }

  try {
    client.capture(event, props);
    return true;
  } catch {
    return false;
  }
}

export function resetTelemetryForTests(
  mockClient: Pick<PostHog, 'capture' | 'opt_out_capturing' | 'opt_in_capturing'> | null = null
): void {
  client = mockClient;
  isBooting = false;
  pendingQueue = [];
  lastSentBySignature.clear();
}
