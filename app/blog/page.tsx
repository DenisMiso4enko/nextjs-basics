import prisma from "@/lib/prisma";
import Link from "next/link";
import PaginationNav from "./PaginationNav";

const PAGE_SIZE = 10;

export default async function Blog({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParamsObj = (await searchParams) ?? {};
  const pageParam = Array.isArray(searchParamsObj.page)
    ? searchParamsObj.page[0]
    : searchParamsObj.page;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);

  const totalPosts = await prisma.post.count();
  const totalPages = Math.ceil(totalPosts / PAGE_SIZE);

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });

  return (
    <div className="flex flex-col flex-1 p-5">
      <header className="mb-5">
        <h1>Welcome to the Blog</h1>
        <p>Read the latest posts below.</p>
      </header>

      <div className="flex flex-col gap-2">
        {posts.map((post) => (
          <Link href={`/blog/${post.id}`} key={post.id}>
            <h2>{post.title}</h2>
          </Link>
        ))}
      </div>

      {totalPages > 1 && <PaginationNav page={page} totalPages={totalPages} />}
    </div>
  );
}

