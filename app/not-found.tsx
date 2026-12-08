import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen px-6 pt-32 lg:px-24">
      <h1 className="text-3xl font-extrabold text-ink">That page doesn&apos;t exist.</h1>
      <p className="mt-4">The address may be mistyped, or the page has moved.</p>
      <p className="mt-8">
        <Link href="/" className="rounded-sm bg-cobalt px-6 py-3 font-bold text-page">Go to the home page</Link>
      </p>
    </section>
  );
}
