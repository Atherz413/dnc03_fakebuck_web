import type { Profile } from './types';

// Sign-up doesn't ask for a name yet, so displayName is often null.
export function profileName(profile: Pick<Profile, 'displayName'>): string {
  return profile.displayName ?? 'ผู้ใช้ Fakebuck';
}

const joinDateFormat = new Intl.DateTimeFormat('th-TH', {
  month: 'long',
  year: 'numeric',
});

// e.g. "ธันวาคม 2569": th-TH counts years in the Buddhist era.
export function formatJoinDate(createdAt: string): string {
  return joinDateFormat.format(new Date(createdAt));
}
