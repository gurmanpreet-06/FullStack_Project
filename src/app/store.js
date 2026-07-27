import { configureStore } from "@reduxjs/toolkit";

import postsReducer from "../features/posts/postsSlice";
import draftsReducer from "../features/drafts/draftsSlice";
import platformReducer from "../features/platforms/platformSlice";

export const store = configureStore({
    reducer: {
        posts: postsReducer,
        drafts: draftsReducer,
        platforms: platformReducer,
    },
});