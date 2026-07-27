import { useSelector } from "react-redux";
import "../styles/draft.css";

function DraftManager({
  onEdit,
  onDelete,
}) {

  const drafts = useSelector(
    (state) => state.drafts.drafts
  );

  return (

    <div className="card shadow-lg mt-4">

      <div className="card-body">

        <h3 className="fw-bold mb-3">
          Saved Drafts
        </h3>

        {drafts.length === 0 ? (

          <div className="alert alert-secondary">
            No drafts saved yet.
          </div>

        ) : (

          drafts.map((draft, index) => (

            <div
              key={draft.id}
              className="draft-card mb-3"
            >

              <h5>
                📝 Draft #{index + 1}
              </h5>

              <small className="text-muted">
                {draft.createdAt}
              </small>

              <p>
                {draft.post || (
                  <span className="text-muted">
                    Image Only Draft
                  </span>
                )}
              </p>

              <div className="mb-2">

                {draft.selectedPlatforms.map((platform) => (

                  <span
                    key={platform}
                    className="badge bg-primary me-2"
                  >
                    {platform}
                  </span>

                ))}

              </div>

              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => onEdit(draft)}
              >
                ✏ Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(draft.id)}
              >
                🗑 Delete
              </button>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default DraftManager;