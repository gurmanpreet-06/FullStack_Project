//Importing necessary libraries and components
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import PostComposer from "./PostComposer";
import PlatformSelector from "./PlatformSelector";
import ValidationPanel from "./ValidationPanel";
import PostPreview from "./PostPreview";
import "../styles/dashboard.css";
import DraftManager from "./DraftManager";
import { saveDraftApi } from "../services/mockApi";

import {
    setPostText,
    setPostImage,
    clearCurrentPost,
    publishPost,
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

  const dispatch = useDispatch();

  const post = useSelector(
    (state) => state.posts.currentPost.text
  );

  const image = useSelector(
    (state) => state.posts.currentPost.image
  );

  const selectedPlatforms = useSelector(
    (state) => state.platforms.selectedPlatforms
  );

  const drafts = useSelector(
    (state) => state.drafts.drafts
  );

  const editingDraftId = useSelector(
    (state) => state.drafts.editingDraftId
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

        alert(`🎉 Post Published Successfully!

  Platforms: ${selectedPlatforms.join(", ")}`);

        dispatch(clearCurrentPost());
        dispatch(clearPlatforms());

    } catch (error) {

        alert("Something went wrong!");

    } finally {

        setPublishLoading(false);

    }

  };

  const editDraft = (draft) => {

    dispatch(setPostText(draft.post));
    dispatch(setPostImage(draft.image));
    dispatch(setPlatforms(draft.selectedPlatforms));
    dispatch(setEditingDraftId(draft.id));

  };

  const handleDeleteDraft = (id) => {

    if (window.confirm("Delete this draft?")) {
        dispatch(deleteDraft(id));
    }

  };

  return (

    <div className="container-fluid py-4">

      {/* Hero */}

      <div className="hero text-center mb-5">

        <h1 className="display-5 fw-bold text-dark">
          Multi Platform Social Dashboard
        </h1>

        <p className="lead text-secondary">
          Create Once • Publish Everywhere
        </p>

      </div>

      {/* Statistics */}

      <div className="row mb-4">

        <div className="col-md-4 mb-3">

          <div className="card stat-card text-center p-3">

            <i className="bi bi-file-post fs-1 text-primary"></i>

            <h5 className="mt-2">Posts Created</h5>

            <h2>1</h2>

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
              editingDraftId={editingDraftId}
              loading={loading}
              publishLoading={publishLoading}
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

        <DraftManager
        
            onEdit={editDraft}

            onDelete={handleDeleteDraft}

        />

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