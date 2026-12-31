import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-350 flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-10">
      <p className="font-mono text-xs text-subtle">404 · Not found</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-lg text-base text-muted-ink">
        This link doesn&apos;t match a published note, question, or project yet.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className={buttonClassName({ variant: 'primary' })}>
          <ArrowLeft className={`h-4 w-4 ${ARROW_MOTION.left}`} />
          <span>Home</span>
        </Link>
        <Link href="/journal" className={buttonClassName({ variant: 'outline' })}>
          <span>Journal</span>
        </Link>
      </div>
    </div>
  );
}
