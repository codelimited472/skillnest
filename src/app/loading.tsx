import { Container } from "@/components/ui/Section";

export default function Loading() {
  return (
    <Container className="flex min-h-[50vh] items-center justify-center py-24" >
      <div role="status" aria-label="Loading" className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-violet" />
    </Container>
  );
}

