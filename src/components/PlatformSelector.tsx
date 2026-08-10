import { useDispatch } from "react-redux";
import { togglePlatform } from "../features/platforms/platformSlice";

interface PlatformSelectorProps {
  selectedPlatforms: string[];
}

function PlatformSelector({
  selectedPlatforms,
}: PlatformSelectorProps) {

  const dispatch = useDispatch();

  const platforms = [
    { name: "Facebook", icon: "bi-facebook", color: "#1877F2" },
    { name: "Instagram", icon: "bi-instagram", color: "#E4405F" },
    { name: "X", icon: "bi-twitter-x", color: "#000000" },
    { name: "LinkedIn", icon: "bi-linkedin", color: "#0A66C2" },
  ];

  return (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body">

        <h4 className="fw-bold mb-4">
          Select Platforms
        </h4>

        {platforms.map((platform) => (

          <div
            key={platform.name}
            className={`platform-card mb-3 ${
              selectedPlatforms.includes(platform.name)
                ? "selected"
                : ""
            }`}
            onClick={() => dispatch(togglePlatform(platform.name))}
          >

            <div className="d-flex justify-content-between align-items-center">

              <div>

                <i
                  className={`bi ${platform.icon} me-3`}
                  style={{
                    color: platform.color,
                    fontSize: "1.6rem",
                  }}
                ></i>

                <strong>{platform.name}</strong>

              </div>

              {selectedPlatforms.includes(platform.name) && (
                <i className="bi bi-check-circle-fill text-success fs-4"></i>
              )}

            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default PlatformSelector;