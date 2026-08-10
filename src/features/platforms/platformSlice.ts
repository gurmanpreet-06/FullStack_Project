import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PlatformState {
    selectedPlatforms: string[];
}

const initialState: PlatformState = {
    selectedPlatforms: [],
};

const platformSlice = createSlice({
    name: "platforms",
    initialState,

    reducers: {
        togglePlatform: (
            state,
            action: PayloadAction<string>
        ) => {

            const platform = action.payload;

            if (state.selectedPlatforms.includes(platform)) {
                state.selectedPlatforms =
                    state.selectedPlatforms.filter(
                        (item) => item !== platform
                    );
            } else {
                state.selectedPlatforms.push(platform);
            }
        },

        clearPlatforms: (state) => {
            state.selectedPlatforms = [];
        },

        setPlatforms: (
            state,
            action: PayloadAction<string[]>
        ) => {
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