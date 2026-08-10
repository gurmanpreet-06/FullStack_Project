import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { PostState } from "../../types/post";

const initialState: PostState = {
    currentPost: {
        text: "",
        image: null,
    },
    publishedPosts: 
        JSON.parse(
            localStorage.getItem("publishedPosts") || "[]"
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
    },
});

export const {
    setPostText,
    setPostImage,
    clearCurrentPost,
    publishPost,
} = postsSlice.actions;

export default postsSlice.reducer;