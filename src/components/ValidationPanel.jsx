import { useSelector } from "react-redux";

function ValidationPanel() {

  const post = useSelector((state) => state.posts.currentPost.text);

  const image = useSelector((state) => state.posts.currentPost.image);

  const selectedPlatforms = useSelector(
    (state) => state.platforms.selectedPlatforms
  );

  const rules = [];

  selectedPlatforms.forEach((platform) => {

    switch (platform) {

      case "Facebook":
        rules.push({
          name: "Facebook",
          valid: true,
          message: "Ready to Publish"
        });
        break;

      case "Instagram":
        rules.push({
          name: "Instagram",
          valid: image,
          message: image
            ? "Image Uploaded"
            : "Image Required"
        });
        break;

      case "X":
        rules.push({
          name: "X",
          valid: post.length <= 280,
          message:
            post.length <= 280
              ? "Ready"
              : "Only 280 Characters Allowed"
        });
        break;

      case "LinkedIn":
        rules.push({
          name: "LinkedIn",
          valid: post.length <= 3000,
          message: "Ready"
        });
        break;

      default:
        break;

    }

  });

  return (

    <div className="card shadow-lg">

      <div className="card-body">

        <h4>Validation Status</h4>

        <hr />

        {rules.length === 0 && (
          <p className="text-muted">
            Select a platform
          </p>
        )}

        {rules.map((rule) => (

          <div
            key={rule.name}
            className={`alert ${
              rule.valid
                ? "alert-success"
                : "alert-danger"
            }`}
          >

            <strong>{rule.name}</strong>

            {" : "}

            {rule.message}

          </div>

        ))}

      </div>

    </div>

  );

}

export default ValidationPanel;