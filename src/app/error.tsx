"use client";

import { Container } from "@/components/ui/Section";

export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <Container className="py-28 text-center">
      <h1 className="text-3xl font-bold text-navy">Something went wrong</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">An unexpected error occurred. Please try again.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-violet-dark px-5 font-semibold text-white shadow-sm hover:bg-navy"
      >
        Try again
      </button>
    </Container>
  );
}
