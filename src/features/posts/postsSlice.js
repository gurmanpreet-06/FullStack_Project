import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentPost: {
        text: "",
        image: null,
    },
    publishedPosts: [],
};

const postsSlice = createSlice({
    name: "posts",
    initialState,

    reducers: {
        setPostText: (state, action) => {
            state.currentPost.text = action.payload;
        },

        setPostImage: (state, action) => {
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
                ...state.currentPost,
            });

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