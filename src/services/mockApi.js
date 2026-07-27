    export const saveDraftApi = (draft) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                data: draft,
                message: "Draft saved successfully"
            });
        }, 1500);
    });
};