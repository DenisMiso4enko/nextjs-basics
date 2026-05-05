import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

async function createPost(formData: FormData) {
  "use server";

  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  if (!title || !content) return;

  // demo user
  await prisma.user.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  await prisma.post.create({
    data: {
      title,
      content,
      userId: 1,
    },
  });

  redirect("/blog");
}

export default function Create() {
  return (
    <div className="flex flex-col flex-1 gap-2 p-5">
      <h1 className="text-2xl font-bold">Create</h1>
      <form action={createPost} className="flex flex-col gap-2 max-w-100">
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="border border-gray-300 rounded-md p-2"
          required
        />
        <input
          type="text"
          name="content"
          placeholder="Content"
          className="border border-gray-300 rounded-md p-2"
          required
        />
        <button type="submit" className="bg-blue-500 text-white rounded-md p-2">
          Create
        </button>
      </form>
    </div>
  );
}

