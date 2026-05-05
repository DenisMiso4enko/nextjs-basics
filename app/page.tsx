import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col flex-1 p-5">
      Home Page
      <Link href="/blog">Blog</Link>
      <Link href="/create">Create</Link>
    </div>
  );
}
