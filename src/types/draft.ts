export interface Draft {
  id: number;
  post: string;
  image: string | null;
  selectedPlatforms: string[];
  createdAt: string;
}