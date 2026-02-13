"use client";

import { useParams } from "next/navigation";
import { celebrities } from "@/data/celebrities";
import { useState } from "react";
import { Search, Camera, Mail, User, Home as HomeIcon, Heart, ChevronRight } from "lucide-react";

export default function ProfilePage() {
  const { id } = useParams();
  const celeb = celebrities.find((c) => c.id === Number(id));
  const [activeTab, setActiveTab] = useState("Selling");

  if (!celeb) return <div className="p-4 text-center">Celebrity not found</div>;

  const photos = celeb.perfumes.map((p) => p.image);

  return (
    <main className="min-h-screen bg-white text-black flex flex-col items-center">

      {/* Profile Header */}
      <section className="w-full max-w-screen-xl px-6 py-8 flex flex-col sm:flex-row items-center sm:items-start border-b border-neutral-200">
        <div className="flex flex-col items-center mb-6 sm:mb-0">
          <img
            src={celeb.image}
            alt={celeb.name}
            className="w-32 h-32 rounded-full object-cover border-4 border-orange-500 mb-4"
          />
        </div>

        <div className="sm:w-2/3 sm:pl-8 flex flex-col items-center sm:items-start">
          <h1 className="text-3xl font-bold text-black mb-2">{celeb.name}</h1>
          <ul className="w-full text-sm text-neutral-600 font-medium space-y-4">
            <li>
              <span className="text-xs text-neutral-500">Total Perfumes</span>
              <span className="text-lg font-semibold text-black">{celeb.stats.perfumesOwned}</span>
            </li>
            <li>
              <span className="text-xs text-neutral-500">Fav Notes</span>
              <span className="text-lg font-semibold text-black">{celeb.stats.favoriteNotes}</span>
            </li>
            <li>
              <span className="text-xs text-neutral-500">Signature Scent</span>
              <span className="text-lg font-semibold text-black">{celeb.stats.signatureScent}</span>
            </li>
          </ul>

          <p className="mt-6 text-sm text-neutral-700 leading-relaxed max-w-3xl sm:text-left">
            {celeb.description || "No swaps or returns ⚡"}
          </p>
        </div>
      </section>

      {/* Perfume Grid */}
      <section className="w-full px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {photos.map((photo, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <img
                src={photo}
                alt={`Perfume ${idx + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black opacity-30 group-hover:opacity-0 transition-opacity" />
              <div className="absolute bottom-4 left-4 text-white text-sm font-semibold group-hover:opacity-100 transition-opacity">
                {celeb.perfumes[idx].name}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
     <nav className="fixed bottom-0 w-full bg-white border-t border-neutral-200 px-8 py-4 flex justify-between items-center z-30">
        <HomeIcon className="w-6 h-6 stroke-[1.5px]" />
        <Search className="w-6 h-6 text-neutral-300 stroke-[1.5px]" />
        <Camera className="w-6 h-6 text-neutral-300 stroke-[1.5px]" />
        <Mail className="w-6 h-6 text-neutral-300 stroke-[1.5px]" />
        <User className="w-6 h-6 text-neutral-300 stroke-[1.5px]" />
      </nav>

    </main>
  );
}
