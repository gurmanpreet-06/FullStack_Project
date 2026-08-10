import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

function PostPreview() {

  const post = useSelector((state: RootState) => state.posts.currentPost.text);

  const image = useSelector((state: RootState) => state.posts.currentPost.image);

  const selectedPlatforms = useSelector(
    (state: RootState) => state.platforms.selectedPlatforms
  );

  return (
    <div className="card shadow-lg">
      <div className="card-body">

        <h4 className="fw-bold mb-3">Live Preview</h4>

        <div className="border rounded-4 p-4">

          <div className="d-flex align-items-center">
            <div
              className="bg-primary rounded-circle text-white d-flex justify-content-center align-items-center"
              style={{ width: 50, height: 50 }}
            >
              G
            </div>

            <div className="ms-3">
              <h5 className="mb-0">Guest User</h5>
              <small className="text-muted">Just now</small>
            </div>
          </div>

          <hr />

          <p>{post || "Start typing to see your preview..."}</p>

          {image && (
            <img
              src={image}
              className="img-fluid rounded-4 mb-3"
              alt="Preview"
            />
          )}

          <div className="mb-3">
            {selectedPlatforms.map((platform: string) => (
              <span
                key={platform}
                className="badge bg-primary me-2"
              >
                {platform}
              </span>
            ))}
          </div>

          <hr />

          <div className="d-flex justify-content-around">
            👍 Like
            💬 Comment
            ↗ Share
          </div>

        </div>

      </div>
    </div>
  );
}

export default PostPreview;