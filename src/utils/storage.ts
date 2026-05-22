import { SavedQRCode } from '../types';

const CODES_KEY = 'qr_saved_codes';
const PROFILE_KEY = 'qr_user_profile';

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  billingType: 'company' | 'private';
  companyName: string;
  taxId: string;
  billingFirstName: string;
  billingSurname: string;
  billingEmail: string;
  address: string;
  postalCode: string;
  city: string;
  country: string;
}

const DEFAULT_PROFILE: UserProfile = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  billingType: 'company',
  companyName: '',
  taxId: '',
  billingFirstName: '',
  billingSurname: '',
  billingEmail: '',
  address: '',
  postalCode: '',
  city: '',
  country: '',
};

export function getSavedCodes(): SavedQRCode[] {
  try {
    const raw = localStorage.getItem(CODES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addSavedCode(code: SavedQRCode): void {
  const codes = getSavedCodes();
  codes.unshift(code);
  localStorage.setItem(CODES_KEY, JSON.stringify(codes));
}

export function deleteSavedCode(id: string): void {
  const codes = getSavedCodes().filter(c => c.id !== id);
  localStorage.setItem(CODES_KEY, JSON.stringify(codes));
}

export function getUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}
