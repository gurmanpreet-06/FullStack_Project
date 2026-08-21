export interface CurrentPost {
    text: string;
    image: string | null;
}

export interface PublishedPost extends CurrentPost {
    id: number;
    publishedAt: string;
}

export interface ScheduledPost extends CurrentPost {
    id: number;
    scheduledAt: string;
    platforms: string[];
}

export interface PostState {
    currentPost: CurrentPost;
    publishedPosts: PublishedPost[];
    scheduledPosts: ScheduledPost[];
}