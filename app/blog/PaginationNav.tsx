"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function PaginationNav({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const prev = Math.max(1, page - 1);
  const next = Math.min(totalPages, page + 1);

  const goTo = (targetPage: number) => {
    startTransition(() => {
      router.push(`/blog?page=${targetPage}`);
    });
  };

  return (
    <nav className="mt-6 flex items-center gap-3">
      <button
        type="button"
        onClick={() => goTo(prev)}
        disabled={page <= 1 || isPending}
        className="disabled:opacity-50"
      >
        Prev
      </button>

      <span>
        Page {page} / {totalPages}
      </span>

      <button
        type="button"
        onClick={() => goTo(next)}
        disabled={page >= totalPages || isPending}
        className="disabled:opacity-50"
      >
        Next
      </button>

      {isPending ? <span className="opacity-70">Loading...</span> : null}
    </nav>
  );
}

