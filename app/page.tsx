export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold">
        Hi, I'm Mayur 👋
      </h1>

      <p className="mt-4 text-lg text-gray-400">
        Full Stack Developer | AI & Data Science Enthusiast
      </p>

      <button className="mt-6 px-6 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition">
        View My Work
      </button>
    </main>
  );
}