import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export function isNativeApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function initNativeShell(): Promise<void> {
  if (!isNativeApp()) return;

  try {
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#09090b' });
    await StatusBar.setOverlaysWebView({ overlay: false });
  } catch {
    // Ignore status bar errors on unsupported devices
  }

  try {
    // Wait a moment so the first React frame paints before revealing the game
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        void SplashScreen.hide({ fadeOutDuration: 220 });
      }, 120);
    });
  } catch {
    // Ignore splash hide errors
  }
}

export function triggerNativeHaptic(pattern: number | number[]): void {
  if (!isNativeApp()) return;

  try {
    if (Array.isArray(pattern)) {
      // Multi-pulse pattern (Fever Mode, Rat Bounty, Safe Crack, Shop Upgrades)
      void Haptics.notification({ type: NotificationType.Success });
      return;
    }

    if (pattern >= 80) {
      // Heavy miss buzz
      void Haptics.notification({ type: NotificationType.Error });
    } else if (pattern >= 22) {
      // Medium purchase / start tap
      void Haptics.impact({ style: ImpactStyle.Medium });
    } else {
      // Crisp light match tap
      void Haptics.impact({ style: ImpactStyle.Light });
    }
  } catch {
    // Ignore native haptic errors
  }
}
