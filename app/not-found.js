import Link from "next/link";
export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-surface px-4 pt-40 pb-24">
      <div className="text-center">
        <p className="text-6xl font-extrabold text-primary">404</p>
        <h1 className="mt-3 text-2xl font-bold text-navy">Page not found</h1>
        <p className="mx-auto mt-2 max-w-md text-body">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/" className="btn-gradient mt-7 inline-block rounded-full px-7 py-3 font-bold text-white">Go home</Link>
      </div>
    </section>
  );
}
