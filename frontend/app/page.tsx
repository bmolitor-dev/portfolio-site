import Image from "next/image";

export default function Home() {
  return (
    <section className="prose">
      <h1 className="text-4xl font-bold text-blue-600">
        Welcome to My Portfolio
      </h1>

      <p className="mt-4">
        This site is built from scratch using Next.js, TypeScript, and Tailwind CSS — with each part added and understood manually.
      </p>
    </section>
  );
}
