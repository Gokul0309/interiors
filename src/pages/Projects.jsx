import { useState } from "react";
import projects from "../data/projects";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h3 className="font-serif text-4xl mb-16">
        Our <span className="text-gold">Projects</span>
      </h3>

      <div className="grid md:grid-cols-2 gap-16">
        {projects.map((p, i) => (
          <div
            key={i}
            onClick={() => setActiveProject(p)}
            className="cursor-pointer group rounded-3xl overflow-hidden bg-white dark:bg-darksurface shadow-xl hover:-translate-y-2 transition"
          >
            <div className="relative h-80">
              <img
                src={p.images[0]}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            <div className="p-8">
              <h4 className="font-serif text-2xl mb-1">
                {p.client}
              </h4>
              <p className="text-neutral-600 dark:text-neutral-400">
                {p.location}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-center justify-center">
          <div className="bg-white dark:bg-darksurface max-w-5xl w-full rounded-3xl p-8 relative">

            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 text-xl"
            >
              ✕
            </button>

            <h3 className="font-serif text-3xl mb-6">
              {activeProject.client}
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {activeProject.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-full h-64 object-cover rounded-xl"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
