// What a profile page shows. No email: a profile may be someone else's.
export interface Profile {
  displayName: string | null;
  bio: string | null;
  profileImageUrl: string | null;
  coverImageUrl: string | null;
  // ISO 8601, as it arrives over JSON.
  createdAt: string;
}
