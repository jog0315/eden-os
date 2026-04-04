export interface Post {
  id: string;
  user_id: string;
  content: string;
  status: "draft" | "scheduled" | "posted";
  scheduled_at: string | null;
  created_at: string;
}

export interface GenerateRequest {
  genre: string;
  target: string;
  tone: string;
  keyword?: string;
}

export interface GenerateResponse {
  content: string;
}
