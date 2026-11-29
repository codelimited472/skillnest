import Button from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="font-display text-6xl font-bold text-violet">404</p>
      <h1 className="mt-4 text-3xl font-bold text-navy">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/contact" variant="secondary">Contact us</Button>
      </div>
    </Container>
  );
}

