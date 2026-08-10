import { createSlice } from "@reduxjs/toolkit";
import type { Draft } from "../../types/draft";

interface DraftState {
    drafts: Draft[];
    editingDraftId: number | null;
}

const initialState = {
    drafts: JSON.parse(localStorage.getItem("drafts") ?? "[]"),
    editingDraftId: null,
};

const draftsSlice = createSlice({
    name: "drafts",
    initialState,

    reducers: {
        saveDraft: (state, action) => {
            state.drafts.push(action.payload);

            localStorage.setItem(
                "drafts",
                JSON.stringify(state.drafts)
            );
        },

        deleteDraft: (state, action) => {
            state.drafts = state.drafts.filter(
                (draft: Draft) => draft.id !== action.payload
            );

            localStorage.setItem(
                "drafts",
                JSON.stringify(state.drafts)
            );
        },

        updateDraft: (state, action) => {
            const index = state.drafts.findIndex(
                (draft: Draft) => draft.id === action.payload.id
            );

            if (index !== -1) {
                state.drafts[index] = action.payload;
            }

            localStorage.setItem(
                "drafts",
                JSON.stringify(state.drafts)
            );
        },

        setEditingDraftId: (state, action) => {
            state.editingDraftId = action.payload;
        },

        clearEditingDraftId: (state) => {
            state.editingDraftId = null;
        },
    },
});

export const {
    saveDraft,
    deleteDraft,
    updateDraft,
    setEditingDraftId,
    clearEditingDraftId,
} = draftsSlice.actions;

export default draftsSlice.reducer;