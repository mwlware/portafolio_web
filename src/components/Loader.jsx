// A simple, non-3D loader component that can be used as a Suspense fallback.

const Loader = () => {
  return (
    // This uses a div styled to take up the full screen,
    // placing a simple spinner in the center.
    // It's implemented with Tailwind CSS classes to match the project's styling.
    <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-black">
      <div className="w-20 h-20 border-8 border-dashed rounded-full animate-spin border-blue-600"></div>
    </div>
  );
};

export default Loader;
