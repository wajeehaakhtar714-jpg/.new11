const HomePage = () => {
  return (
    <div className="text-center">
      <img
        src="/Homepage Banner.jpg"
        alt="Homepage Banner.jpg"
        className="mx-auto rounded-2xl shadow-lg mb-6 w-full max-w-2xl"
      />
      <h2 className="text-3xl font-bold">Welcome to My Website</h2>
      <p className="text-gray-600 mt-2">
        This is the Home page built with Next.js 15 and TailwindCSS.
      </p>
    </div>
  );
};

export default HomePage;