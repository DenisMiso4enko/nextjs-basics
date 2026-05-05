import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

async function editPost(formData: FormData) {
  "use server";
  const id = Number(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  if (!id || !title || !content) return;
  await prisma.post.update({ where: { id }, data: { title, content } });
  redirect("/blog");
}

async function deletePost(formData: FormData) {
  "use server";
  const id = Number(formData.get("id") ?? "");
  if (!id) return;
  await prisma.post.delete({ where: { id } });
  redirect("/blog");
}

export default async function EditPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { id: Number(slug) } });
  if (!post) return null;

  return (
    <div className="flex flex-col flex-1 p-5">
      <h1>Edit Post: {slug}</h1>
      <form action={editPost} className="flex flex-col gap-2 max-w-100">
        <input type="hidden" name="id" value={post.id} />
        <input
          type="text"
          name="title"
          className="border border-gray-300 rounded-md p-2"
          defaultValue={post.title}
          required
        />
        <input
          type="text"
          name="content"
          className="border border-gray-300 rounded-md p-2"
          defaultValue={post.content}
          required
        />
        <button type="submit" className="bg-blue-500 text-white rounded-md p-2">
          Edit
        </button>
      </form>

      <form action={deletePost} className="mt-2 max-w-100">
        <input type="hidden" name="id" value={post.id} />
        <button
          type="submit"
          className="w-full bg-red-500 text-white rounded-md p-2"
        >
          Delete
        </button>
      </form>
    </div>
  );
}
