/**
 * Utility to manage trusted devices in localStorage.
 * Trusts are stored per email with an absolute expiry date.
 */

export interface TrustEntry {
    email: string;
    expiry: string; // ISO string
}

const STORAGE_KEY = 'trusted_devices';

export const getTrustedDevices = (): TrustEntry[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('Failed to parse trusted devices', e);
        return [];
    }
};

export const isDeviceTrusted = (email: string): boolean => {
    const devices = getTrustedDevices();
    const entry = devices.find(d => d.email === email);
    if (!entry) return false;

    const expiryDate = new Date(entry.expiry);
    const now = new Date();
    
    return expiryDate > now;
};

export const trustDevice = (email: string): void => {
    const devices = getTrustedDevices().filter(d => d.email !== email);
    
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 60); // 60 days from now
    
    devices.push({
        email,
        expiry: expiry.toISOString()
    });
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
};
