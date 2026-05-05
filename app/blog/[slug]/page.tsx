import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { id: Number(slug) } });
  if (!post) return null;

  return (
    <div className="flex flex-col flex-1 p-5">
      <h1>Blog Single Post: {slug}</h1>
      <p>Title: {post.title}</p>
      <p>Content: {post.content}</p>
      <Link className="underline mt-4" href={`/blog/${slug}/edit`}>
        Edit
      </Link>
    </div>
  );
}

