import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

function PublishedPosts() {

    const publishedPosts = useSelector(
        (state: RootState) => state.posts.publishedPosts
    );

    return (

        <div className="card shadow-lg mt-4">

            <div className="card-body">

                <h3 className="fw-bold mb-3">
                    Published Posts
                </h3>

                {publishedPosts.length === 0 ? (

                    <div className="alert alert-secondary">
                        No published posts yet.
                    </div>

                ) : (

                    publishedPosts.map((post) => (

                        <div
                            key={post.id}
                            className="draft-card mb-3"
                        >

                            <small className="text-muted">
                                Published
                            </small>

                            {post.text && (
                                <p className="mt-2">
                                    {post.text}
                                </p>
                            )}

                            {post.image && (
                                <img
                                    src={post.image}
                                    alt="Published"
                                    className="img-fluid rounded mb-3"
                                    style={{
                                        maxHeight: "300px",
                                        objectFit: "cover",
                                    }}
                                />
                            )}

                            {!post.text && !post.image && (
                                <p className="text-muted mt-2">
                                    Empty Post
                                </p>
                            )}

                            {post.image && (

                                <img
                                    src={post.image}
                                    alt="Published"
                                    className="img-fluid rounded mb-3"
                                />

                            )}

                            <div className="d-flex justify-content-between align-items-center">

                                <small className="text-success fw-bold">
                                    Published
                                </small>

                                <small className="text-muted">
                                    {post.publishedAt}
                                </small>

                            </div>

                        </div>

                    ))

                )}  

            </div>

        </div>

    );

}

export default PublishedPosts;