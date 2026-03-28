import Image from "next/image";
import Link from "next/link";

export default function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-orange-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/icon.jpg" alt="I Am Alive" width={40} height={40} className="rounded-xl" />
            <span className="text-xl font-bold text-gray-900">
              I&apos;m<span className="text-orange-500">Alive</span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-orange-500 hover:text-orange-600 transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{title}</h1>
          <p className="text-sm text-gray-400 mb-10">Last updated: {lastUpdated}</p>
          <div className="prose prose-gray prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-600 prose-li:text-gray-600 prose-a:text-orange-500 hover:prose-a:text-orange-600 max-w-none [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-lg [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2">
            {children}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image src="/icon.jpg" alt="I Am Alive" width={32} height={32} className="rounded-lg" />
              <span className="text-white font-bold">
                I&apos;m<span className="text-orange-500">Alive</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/data-deletion" className="hover:text-white transition-colors">Data Deletion</Link>
            </div>
            <p className="text-sm">&copy; {new Date().getFullYear()} I Am Alive. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
