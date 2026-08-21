//Importing necessary libraries and components
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import PostComposer from "./PostComposer";
import PlatformSelector from "./PlatformSelector";
import ValidationPanel from "./ValidationPanel";
import PostPreview from "./PostPreview";
import "../styles/dashboard.css";
import DraftManager from "./DraftManager";
import { saveDraftApi } from "../services/mockApi";
import type { Draft } from "../types/draft";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import PublishedPosts from "./PublishedPosts";
import Calendar from "./Calendar";

import {
    setPostText,
    setPostImage,
    clearCurrentPost,
    publishPost,
    schedulePost,
    reschedulePost,
} from "../features/posts/postsSlice";

import {
    togglePlatform,
    clearPlatforms,
    setPlatforms,
} from "../features/platforms/platformSlice";

import {
    saveDraft,
    deleteDraft,
    updateDraft,
    setEditingDraftId,
    clearEditingDraftId,
} from "../features/drafts/draftsSlice";

// Dashboard Component
function Dashboard() {

  const [loading, setLoading] = useState(false);
  const [publishLoading, setPublishLoading] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();

  const user = useSelector(
      (state: RootState) => state.auth.user
  );

  const role = user?.role;

  const post = useSelector(
    (state: RootState) => state.posts.currentPost.text
  );

  const image = useSelector(
    (state: RootState) => state.posts.currentPost.image
  );

  const selectedPlatforms = useSelector(
    (state: RootState) => state.platforms.selectedPlatforms
  );

  const drafts = useSelector(
    (state: RootState) => state.drafts.drafts
  );

  const publishedPosts = useSelector(
    (state: RootState) => state.posts.publishedPosts
  );

  const editingDraftId = useSelector(
    (state: RootState) => state.drafts.editingDraftId
  );


  const handleSaveDraft = async () => {

    if (post.trim() === "" && !image) return;

    setLoading(true);

    try {

        const newDraft = {
            id: editingDraftId || Date.now(),
            post,
            image,
            selectedPlatforms,
            createdAt: new Date().toLocaleString(),
        };

        const response = await saveDraftApi(newDraft);

        if (response.success) {

            if (editingDraftId) {
                dispatch(updateDraft(response.data));
            } else {
                dispatch(saveDraft(response.data));
            }

            alert(response.message);
        }

        dispatch(clearCurrentPost());
        dispatch(clearPlatforms());
        dispatch(clearEditingDraftId());

    } catch (error) {

        alert("Something went wrong!");

    } finally {

        setLoading(false);

    }
  };

  const handleLogout = () => {

    dispatch(logout());

    navigate("/login");

  };

  const handlePublishPost = async () => {

    if (post.trim() === "") {
        alert("Please write a post first.");
        return;
    }

    if (selectedPlatforms.length === 0) {
        alert("Please select at least one platform.");
        return;
    }

    if (selectedPlatforms.includes("Instagram") && !image) {
        alert("Instagram requires an image.");
        return;
    }

    if (selectedPlatforms.includes("X") && post.length > 280) {
        alert("X allows only 280 characters.");
        return;
    }

    if (selectedPlatforms.includes("LinkedIn") && post.length > 3000) {
        alert("LinkedIn allows only 3000 characters.");
        return;
    }

    setPublishLoading(true);

    try {

        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Save the post in Redux + localStorage
        dispatch(publishPost());

        // Clear selected platforms
        dispatch(clearPlatforms());

        // Clear editing mode if any
        dispatch(clearEditingDraftId());

        alert(`🎉 Post Published Successfully!

        Platforms: ${selectedPlatforms.join(", ")}`);

    } catch (error) {

        alert("Something went wrong!");

    } finally {

        setPublishLoading(false);

    }

  };

  const editDraft = (draft: Draft) => {

    dispatch(setPostText(draft.post));
    dispatch(setPostImage(draft.image));
    dispatch(setPlatforms(draft.selectedPlatforms));
    dispatch(setEditingDraftId(draft.id));

  };

  const handleDeleteDraft = (id: number) => {

    if (window.confirm("Delete this draft?")) {
        dispatch(deleteDraft(id));
    }

  };

  const handleSchedulePost = (scheduledAt: string) => {

    if (selectedPlatforms.length === 0) {
        alert("Please select at least one platform.");
        return;
    }

    if (selectedPlatforms.includes("Instagram") && !image) {
        alert("Instagram requires an image.");
        return;
    }

    if (
        selectedPlatforms.includes("X") &&
        post.length > 280
    ) {
        alert("X allows only 280 characters.");
        return;
    }

    if (
        selectedPlatforms.includes("LinkedIn") &&
        post.length > 3000
    ) {
        alert("LinkedIn allows only 3000 characters.");
        return;
    }

    dispatch(
        schedulePost({
            scheduledAt,
            platforms: selectedPlatforms,
        })
    );

    dispatch(clearPlatforms());

    alert("📅 Post scheduled successfully!");
};

  return (

    <div className="container-fluid py-4">

      {/* Hero */}

      <div className="hero mb-5">

        <div className="d-flex justify-content-between align-items-center">

            <div>

                <h1 className="display-5 fw-bold text-dark">
                    Multi Platform Social Dashboard
                </h1>

                <p className="lead text-secondary">
                    Create Once • Publish Everywhere
                </p>

            </div>

            <div className="text-end">

                <h5 className="mb-1">
                    👤 {user?.username}
                </h5>

                <small className="text-muted">
                    Role : {role}
                </small>

                <br />

                <button
                    className="btn btn-danger btn-sm mt-2"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>

      </div>

      {/* Statistics */}

      <div className="row mb-4">

        <div className="col-md-4 mb-3">

          <div className="card stat-card text-center p-3">

            <i className="bi bi-file-post fs-1 text-primary"></i>

            <h5 className="mt-2">Published Posts</h5>

            <h2>{publishedPosts.length}</h2>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card stat-card text-center p-3">

            <i className="bi bi-grid-fill fs-1 text-success"></i>

            <h5 className="mt-2">Platforms Selected</h5>

            <h2>{selectedPlatforms.length}</h2>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card stat-card text-center p-3">

            <i className="bi bi-pencil-square fs-1 text-warning"></i>

            <h5 className="mt-2">Characters</h5>

            <h2>{post.length}</h2>

          </div>

        </div>

      </div>

      {/* Main Section */}

      <div className="row g-4">

        <div className="col-lg-8">

          <PostComposer
              post={post}
              image={image}
              saveDraft={handleSaveDraft}
              publishPost={handlePublishPost}
              schedulePost={handleSchedulePost}
              editingDraftId={editingDraftId}
              loading={loading}
              publishLoading={publishLoading}
              role={role}
          />

        </div>

        <div className="col-lg-4">

          <PlatformSelector
            selectedPlatforms={selectedPlatforms}
          />

          <div className="mt-3">

            <ValidationPanel />

          </div>

        </div>

      </div>

      {/* Preview */}

      <div className="mt-4">

        <PostPreview />

        <PublishedPosts />

        <DraftManager
        
            onEdit={editDraft}

            onDelete={handleDeleteDraft}

            role={role}

        />

      </div>

      {/* Calendar */}
      <div className="mt-4">
          <Calendar />    
      </div>

      {/* Footer */}

      <footer className="text-center mt-5 text-secondary">

        <hr />

        <p>
          © 2026 Multi Platform Post Composer | React + Bootstrap
        </p>

      </footer>

    </div>

  );

}

export default Dashboard;