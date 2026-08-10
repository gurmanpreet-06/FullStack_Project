import type { Draft } from "../types/draft";

export const saveDraftApi = (
  draft: Draft
): Promise<{
  success: boolean;
  data: Draft;
  message: string;
}> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,  
        data: draft,
        message: "Draft saved successfully",
      });
    }, 1500);
  });
};