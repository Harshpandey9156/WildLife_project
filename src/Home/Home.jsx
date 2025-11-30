import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="w-full bg-gray-50">

      {/* ------------------- HERO SECTION ------------------- */}
      <section className="w-full min-h-[80vh] bg-green-700 text-white flex items-center px-10 py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-extrabold leading-tight mb-4">
            Guardians of Wildlife
          </h1>
          <p className="text-lg opacity-90 mb-6">
            A government initiative to promote awareness, conservation, and 
            protection of wildlife for future generations. Explore policies, 
            programs, extinct species, and the importance of biodiversity.
          </p>

          <Link
            to="/programs"
            className="px-6 py-3 bg-yellow-400 text-green-900 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Explore Programs
          </Link>
        </div>

        <div className="hidden md:flex justify-end w-full">
          <img
            src="/wildlife-hero.png"
            className="w-[380px] rounded-xl shadow-lg"
            alt="Wildlife Hero"
          />
        </div>
      </section>

      {/* ------------------- ABOUT SECTION ------------------- */}
      <section className="px-10 py-16 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-4">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-gray-700 text-lg">
          With the rise in population, environmental balance is at risk. This platform
          educates citizens about the need to conserve wildlife, protect endangered
          species, and support government policies & welfare programs for animals.
        </p>
      </section>

      {/* ------------------- KEY FEATURES ------------------- */}
      <section className="px-10 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
          Website Highlights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="p-6 bg-green-100 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Wildlife Encyclopedia
            </h3>
            <p className="text-gray-700">
              Explore detailed information about endangered and extinct species.
            </p>
          </div>

          <div className="p-6 bg-green-100 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Government Policies
            </h3>
            <p className="text-gray-700">
              Learn about the wildlife protection acts, programs & conservation projects.
            </p>
          </div>

          <div className="p-6 bg-green-100 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Wildlife Awareness Blogs
            </h3>
            <p className="text-gray-700">
              Read informative blogs to understand why saving wildlife matters.
            </p>
          </div>

        </div>
      </section>

      {/* ------------------- PREVIEW SECTIONS ------------------- */}
      <section className="px-10 py-16">
        <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
          Explore Resources
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Animals Section */}
          <Link
            to="/animals"
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-6"
          >
            <img
              src="/animals-preview.jpg"
              className="w-full rounded-lg mb-4"
              alt="Animals"
            />
            <h3 className="text-2xl font-bold text-green-800 mb-2">Animals</h3>
            <p className="text-gray-600">
              Discover extinct, endangered, and newly imported species.
            </p>
          </Link>

          {/* Programs Section */}
          <Link
            to="/programs"
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-6"
          >
            <img
              src="/programs-preview.jpg"
              className="w-full rounded-lg mb-4"
              alt="Programs"
            />
            <h3 className="text-2xl font-bold text-green-800 mb-2">Programs</h3>
            <p className="text-gray-600">
              Know about initiatives supporting animal welfare and ecosystem conservation.
            </p>
          </Link>

          {/* Blogs Section */}
          <Link
            to="/blogs"
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-6"
          >
            <img
              src="/blogs-preview.jpg"
              className="w-full rounded-lg mb-4"
              alt="Blogs"
            />
            <h3 className="text-2xl font-bold text-green-800 mb-2">Blogs</h3>
            <p className="text-gray-600">
              Stay updated with wildlife-related facts, research, and awareness posts.
            </p>
          </Link>

        </div>
      </section>


      {/* ------------------- CALL TO ACTION ------------------- */}
      <section className="px-10 py-20 bg-green-700 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Join the Conservation Movement</h2>
        <p className="max-w-2xl mx-auto mb-6 text-lg">
          Together we can make a difference. Explore resources and contribute to
          wildlife protection initiatives.
        </p>

        <Link
          to="/contact"
          className="px-8 py-3 bg-yellow-400 text-green-900 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Contact Us
        </Link>
      </section>

    </div>
  );
}

export default Home;

