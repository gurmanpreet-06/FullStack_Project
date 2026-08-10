import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

import postsReducer from "../features/posts/postsSlice";
import draftsReducer from "../features/drafts/draftsSlice";
import platformReducer from "../features/platforms/platformSlice";

export const store = configureStore({
    reducer: { 
        auth: authReducer, 
        posts: postsReducer,
        drafts: draftsReducer,
        platforms: platformReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;