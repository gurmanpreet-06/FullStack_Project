export interface CurrentPost {
    text: string;
    image: string | null;
}

export interface PublishedPost extends CurrentPost {
    id: number;
    publishedAt: string;
}

export interface PostState {
    currentPost: CurrentPost;
    publishedPosts: PublishedPost[];
}