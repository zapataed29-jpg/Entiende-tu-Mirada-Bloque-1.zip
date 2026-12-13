import { DEFAULT_EYE_PROFILE } from '../data/analyzerSteps';
import { EyeCategoryKey, EyeProfile } from '../types';

const USER_NAME_KEY = 'automaquillaje_user_name';
const EYE_PROFILE_KEY = 'automaquillaje_eye_profile';

export function getStoredUserName(): string {
  try {
    const val = window.localStorage.getItem(USER_NAME_KEY);
    return val ? val.trim() : '';
  } catch {
    return '';
  }
}

export function setStoredUserName(name: string): void {
  try {
    window.localStorage.setItem(USER_NAME_KEY, name.trim());
  } catch {
    // Storage unavailable
  }
}

export function getStoredEyeProfile(): EyeProfile {
  const base: EyeProfile = {
    forma: [...DEFAULT_EYE_PROFILE.forma],
    parpado: [...DEFAULT_EYE_PROFILE.parpado],
    profundidad: [...DEFAULT_EYE_PROFILE.profundidad],
    direccion: [...DEFAULT_EYE_PROFILE.direccion],
    espacio: [...DEFAULT_EYE_PROFILE.espacio],
  };

  try {
    const raw = window.localStorage.getItem(EYE_PROFILE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<Record<EyeCategoryKey, unknown>>;
    (Object.keys(base) as EyeCategoryKey[]).forEach((k) => {
      const val = parsed[k];
      if (Array.isArray(val) && val.length > 0) {
        base[k] = val.filter((v): v is string => typeof v === 'string' && v.length > 0);
      } else if (typeof val === 'string' && val.length > 0) {
        base[k] = [val];
      }
    });
    return base;
  } catch {
    return base;
  }
}

export function setStoredEyeProfile(profile: EyeProfile): void {
  try {
    window.localStorage.setItem(EYE_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Storage unavailable
  }
}
