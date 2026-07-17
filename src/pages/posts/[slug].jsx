import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { getPost } from "@/api/postsApi";

export default function EditPost() {
  const router = useRouter();
  const { slug } = router.query;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState([]);

  // Load the existing post data
  useEffect(() => {
    if (!slug) return;

    getPost(slug).then((post) => {
      if (post) {
        setTitle(post.title);
        setDescription(post.description);
      }
    });
  }, [slug]);

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/posts/${slug}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      }
    );

    const data = await response.json();

    if (response.status === 200) {
      // Redirect to updated post
      router.push(`/posts/${data.post.slug}`);
    } else {
      // Show validation errors
      setErrors(data.errors || ["Something went wrong"]);
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">Edit Post</h1>

      {errors.length > 0 && (
        <ul className="mb-4 text-red-600">
          {errors.map((err, i) => (
            <li key={i}>{err}</li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Title</label>
          <input
            className="border p-2 w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <input
            className="border p-2 w-full"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
