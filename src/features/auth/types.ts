// The user as the API returns it. Dates arrive as ISO strings over JSON.
export interface User {
  id: string;
  email: string;
  displayName: string | null;
  bio: string | null;
  profileImageUrl: string | null;
  coverImageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
