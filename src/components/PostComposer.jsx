import { useDispatch } from "react-redux";
import {
    setPostText,
    setPostImage,
} from "../features/posts/postsSlice";

function PostComposer({
  post,
  image,
  saveDraft,
  publishPost,
  editingDraftId,
  loading,
  publishLoading
}) {

  const dispatch = useDispatch();

  const handleImage = (e) => {
    if (e.target.files[0]) {
      dispatch(
        setPostImage(
          URL.createObjectURL(e.target.files[0])
        )
      );
    }
  };

  return (

    <div className="card shadow-lg border-0 rounded-4">

      <div className="card-body p-4">

        <div className="d-flex align-items-center mb-4">

          <div
            className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center"
            style={{
              width: "60px",
              height: "60px",
              fontSize: "24px"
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
          rows="7"
          placeholder="What's happening today?"
          value={post}
          onChange={(e) =>
            dispatch(setPostText(e.target.value))
          }
        ></textarea>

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
                  width: `${Math.min(post.length / 30, 100)}%`
                }}
              ></div>

            </div>

            <div className="d-grid gap-2 mt-3">

              <button
                className="btn btn-success"
                onClick={saveDraft}
                disabled={(post.trim() === "" && !image) || loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Saving Draft...
                  </>
                ) : (
                  <>
                    <i className="bi bi-save me-2"></i>
                    {editingDraftId ? "Update Draft" : "Save Draft"}
                  </>
                )}
              </button>

              <button
                className="btn btn-primary"
                onClick={publishPost}
                disabled={(post.trim() === "" && !image) || publishLoading}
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

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default PostComposer;