import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { PostState } from "../../types/post";

const initialState: PostState = {
    currentPost: {
        text: "",
        image: null,
    },

    publishedPosts: JSON.parse(
        localStorage.getItem("publishedPosts") || "[]"
    ),

    scheduledPosts: JSON.parse(
        localStorage.getItem("scheduledPosts") || "[]"
    ),
};

const postsSlice = createSlice({
    name: "posts",
    initialState,

    reducers: {
        setPostText: (
            state,
            action: PayloadAction<string>
        ) => {
            state.currentPost.text = action.payload;
        },

        setPostImage: (
            state,
            action: PayloadAction<string | null>
        ) => {
            state.currentPost.image = action.payload;
        },

        clearCurrentPost: (state) => {
            state.currentPost = {
                text: "",
                image: null,
            };
        },

        publishPost: (state) => {
            state.publishedPosts.push({
                id: Date.now(),
                text: state.currentPost.text,
                image: state.currentPost.image,
                publishedAt: new Date().toLocaleString(),
            });

            localStorage.setItem(
                "publishedPosts",
                JSON.stringify(state.publishedPosts)
            );

            state.currentPost = {
                text: "",
                image: null,
            };
        },

        schedulePost: (
            state,
            action: PayloadAction<{
                scheduledAt: string;
                platforms: string[];
            }>
        ) => {
            state.scheduledPosts.push({
                id: Date.now(),
                text: state.currentPost.text,
                image: state.currentPost.image,
                scheduledAt: action.payload.scheduledAt,
                platforms: action.payload.platforms,
            });

            localStorage.setItem(
                "scheduledPosts",
                JSON.stringify(state.scheduledPosts)
            );

            state.currentPost = {
                text: "",
                image: null,
            };
        },

        reschedulePost: (
            state,
            action: PayloadAction<{
                id: number;
                scheduledAt: string;
            }>
        ) => {
            const post = state.scheduledPosts.find(
                (post) => post.id === action.payload.id
            );

            if (post) {
                post.scheduledAt = action.payload.scheduledAt;
            }

            localStorage.setItem(
                "scheduledPosts",
                JSON.stringify(state.scheduledPosts)
            );
        },
    },
});

export const {
    setPostText,
    setPostImage,
    clearCurrentPost,
    publishPost,
    schedulePost,
    reschedulePost,
} = postsSlice.actions;

export default postsSlice.reducer;