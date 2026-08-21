import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import type { UserRole } from "../types/auth";
import { useState } from "react";

import {
    setPostText,
    setPostImage,
} from "../features/posts/postsSlice";

interface PostComposerProps {
    post: string;
    image: string | null;
    saveDraft: () => void;
    publishPost: () => void;
    schedulePost: (scheduledAt: string) => void;
    editingDraftId: number | null;
    loading: boolean;
    publishLoading: boolean;
    role: UserRole | undefined;
}

function PostComposer({
    post,
    image,
    saveDraft,
    publishPost,
    schedulePost,
    editingDraftId,
    loading,
    publishLoading,
    role,
}: PostComposerProps) {

    const dispatch = useDispatch<AppDispatch>();

    const handleImage = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {

        if (e.target.files && e.target.files[0]) {

            dispatch(
                setPostImage(
                    URL.createObjectURL(e.target.files[0])
                )
            );

        }

    };
    
    const [scheduledAt, setScheduledAt] = useState("");

    return (

        <div className="card shadow-lg border-0 rounded-4">

            <div className="card-body p-4">

                <div className="d-flex align-items-center mb-4">

                    <div
                        className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center"
                        style={{
                            width: "60px",
                            height: "60px",
                            fontSize: "24px",
                        }}
                    >
                        G
                    </div>

                    <div className="ms-3">

                        <h5 className="mb-0 fw-bold">
                            Guest User
                        </h5>

                        <small className="text-muted">
                            Ready to publish
                        </small>

                    </div>

                </div>

                <textarea
                    className="form-control border-0 shadow-none fs-5"
                    rows={7}
                    placeholder="What's happening today?"
                    value={post}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        dispatch(setPostText(e.target.value))
                    }
                />

                <hr />

                {image && (

                    <img
                        src={image}
                        alt="Preview"
                        className="img-fluid rounded-4 mb-4"
                    />

                )}

                <div className="d-flex justify-content-between align-items-center flex-wrap">

                    <div>

                        <label className="btn btn-light me-2">

                            <i className="bi bi-image-fill text-success"></i>

                            <input
                                type="file"
                                hidden
                                onChange={handleImage}
                            />

                        </label>

                        <button
                            className="btn btn-light me-2"
                            onClick={() =>
                                dispatch(setPostText(post + " 😊"))
                            }
                        >
                            😊
                        </button>

                        <button
                            className="btn btn-light me-2"
                            onClick={() =>
                                dispatch(setPostText(post + " #"))
                            }
                        >
                            #
                        </button>

                        <button
                            className="btn btn-light"
                            onClick={() =>
                                dispatch(setPostText(post + " 📍"))
                            }
                        >
                            📍
                        </button>

                    </div>

                    <div style={{ width: "240px" }}>

                        <small className="fw-bold">

                            {post.length}/3000 Characters

                        </small>

                        <div className="progress mt-2">

                            <div
                                className={`progress-bar ${
                                    post.length < 200
                                        ? "bg-success"
                                        : post.length < 280
                                        ? "bg-warning"
                                        : "bg-danger"
                                }`}
                                style={{
                                    width: `${Math.min(post.length / 30, 100)}%`,
                                }}
                            />

                        </div>

                        <div className="d-grid gap-2 mt-3">

                            <button
                                className="btn btn-success"
                                onClick={saveDraft}
                                disabled={
                                    role === "Viewer" ||
                                    ((post.trim() === "" && !image) || loading)
                                }
                                title={
                                    role === "Viewer"
                                        ? "Viewer cannot save drafts."
                                        : ""
                                }
                            >
                                {loading ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                        />
                                        Saving Draft...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-save me-2"></i>
                                        {editingDraftId
                                            ? "Update Draft"
                                            : "Save Draft"}
                                    </>
                                )}
                            </button>

                            {/* Publish Button */}

                            <button
                                className="btn btn-primary"
                                onClick={publishPost}
                                disabled={
                                    role === "Viewer" ||
                                    ((post.trim() === "" && !image) || publishLoading)
                                }
                                title={
                                    role === "Viewer"
                                        ? "Viewer cannot publish posts."
                                        : ""
                                }
                            >
                                {publishLoading ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                        ></span>
                                        Publishing...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-send-fill me-2"></i>
                                        Publish Post
                                    </>
                                )}
                            </button>


                            {/* Schedule Date & Time */}

                            <div className="mt-3">

                                <label className="form-label fw-bold">
                                    Schedule Date & Time
                                </label>

                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={scheduledAt}
                                    onChange={(e) => setScheduledAt(e.target.value)}
                                />

                            </div>


                            {/* Schedule Button */}

                            <button
                                className="btn btn-warning mt-2"
                                onClick={() => {

                                    if (post.trim() === "" && !image) {
                                        alert(
                                            "Please write a post or add an image first."
                                        );
                                        return;
                                    }

                                    if (!scheduledAt) {
                                        alert("Please select a date and time.");
                                        return;
                                    }

                                    schedulePost(scheduledAt);
                                    setScheduledAt("");

                                }}
                                disabled={role === "Viewer"}
                            >
                                <i className="bi bi-calendar-event me-2"></i>
                                Schedule Post
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default PostComposer;