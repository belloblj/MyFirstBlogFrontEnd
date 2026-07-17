import { useRouter } from "next/router";
import { ArticleLayout } from '@/components/ArticleLayout'
import { getPost, getPosts } from "@/api/postsApi"
import { postParameters } from "@/lib/postUtilities"

export async function getStaticPaths() {
  const posts = await getPosts()
  const postParams = posts ? postParameters(posts) : []

  return {
    paths: postParams,
    fallback: false,
  }
}

export async function getStaticProps(context) {
  const currentPost = await getPost(context.params.slug)

  return {
    props: { post: currentPost || {} },
  }
}

export default function Post({ post }) {
  const router = useRouter();

  async function handleDelete() {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/posts/${post.slug}`,
      { method: "DELETE" }
    );

    if (response.status === 200) {
      router.push("/posts");
    } else {
      alert("Could not delete post");
    }
  }

  const meta = {
    author: 'Spencer Sharp',
    date: post.createdDate,
    title: post.title,
    description: post.description,
  }

  return (
    <ArticleLayout meta={meta}>
      {post.description}

      <button
        onClick={handleDelete}
        className="bg-red-600 text-white px-4 py-2 rounded mt-6"
      >
        Delete Post
      </button>
    </ArticleLayout>
  )
}
