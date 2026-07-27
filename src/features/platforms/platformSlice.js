import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedPlatforms: [],
};

const platformSlice = createSlice({
    name: "platforms",
    initialState,

    reducers: {
        togglePlatform: (state, action) => {
            const platform = action.payload;

            if (state.selectedPlatforms.includes(platform)) {
                state.selectedPlatforms = state.selectedPlatforms.filter(
                    (item) => item !== platform
                );
            } else {
                state.selectedPlatforms.push(platform);
            }
        },

        clearPlatforms: (state) => {
            state.selectedPlatforms = [];
        },

        setPlatforms: (state, action) => {
            state.selectedPlatforms = action.payload;
        },
    },
});

export const {
    togglePlatform,
    clearPlatforms,
    setPlatforms,
} = platformSlice.actions;

export default platformSlice.reducer;