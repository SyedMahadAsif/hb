"use client";

import React, { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  Star,
} from "lucide-react";

export default function BirthdayBook() {
  const [page, setPage] = useState(0);

  const storyPages = [
    {
      title: "The Prologue",
      image: "/1.png",
      instruction: "It's your birthday",
      text: "Spend the day exactly your way. Own every moment—you're the protagonist today.",
    },
    {
      title: "Chapter I",
      image: "/2.png",
      instruction: "Read a Book",
      text: "Find a quiet corner and lose yourself in a story for a bit. You deserve the escape.",
    },
    {
      title: "Chapter II",
      image: "/3.png",
      instruction: "Have a Cup of Coffee",
      text: "Take a slow sip and just breathe. You deserve a morning as grounded as your favorite brew.",
    },
    {
      title: "Chapter III",
      image: "/4.png",
      instruction: "Listen to some BTS",
      text: "Turn up the music and let it be your galaxy today. You’re shining brighter than any star.",
    },
    {
      title: "Chapter IV",
      image: "/6.png",
      instruction: "Have a Donut",
      text: "Go ahead and have a glazed donut—honestly, it's only fair because you're twice as sweet.",
    },
    {
      title: "Chapter V",
      image: "/5.png",
      instruction: "Watch some K-Dramas",
      text: "Time for blankets and snacks. Let the heart-fluttering moments be the backdrop of your night.",
    },
    {
      title: "The Epilogue",
      image: "/7.jpg",
      instruction: "To The Birthday Girl",
      text: "Oh god, someone is 26! Happy Birthday to the girl who actually makes my life worth living. You're the literal light in my world, and honestly, I don’t know what I’d do without you. I hope this year is as iconic as you are. Stay exactly who you are, because you're my favorite person in the world.",
    },
  ];

  const next = () =>
    page < storyPages.length - 1 && setPage(page + 1);
  const prev = () => page > 0 && setPage(page - 1);

  return (
    <main className="fixed inset-0 bg-[#EBE9E4] flex items-center justify-center p-4 font-serif text-[#3D3D3D]">
      
      {/* Book Wrapper */}
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#FCFAF7] shadow-2xl rounded-md overflow-hidden flex flex-col md:flex-row">

        {/* Spine (Desktop Only) */}
        <div className="hidden md:block w-[6px] bg-[#2C2926]" />

        {/* LEFT / TOP PAGE (Image) */}
        <div className="md:w-1/2 w-full flex items-center justify-center bg-[#F8F5F0] p-6 md:p-10 border-b md:border-b-0 md:border-r border-neutral-200">
          <img
            key={page}
            src={storyPages[page].image}
            alt="Birthday Visual"
            className="max-w-full max-h-[40vh] md:max-h-[65vh] object-cover transition-all duration-500"
          />
        </div>

        {/* RIGHT / BOTTOM PAGE (Text + Controls) */}
        <div className="md:w-1/2 w-full flex flex-col justify-between p-6 md:p-10">

          {/* Text Section */}
          <div>
            <div className="flex justify-between items-center mb-4 border-b border-neutral-200 pb-2">
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] opacity-50">
                {storyPages[page].title}
              </span>
              <Star size={14} className="text-amber-400" />
            </div>

            <h2 className="text-lg md:text-2xl italic mb-3 text-[#1A1A1A]">
              {storyPages[page].instruction}
            </h2>

            <div className="h-[2px] w-10 md:w-14 bg-rose-200 mb-4" />

            <p className="font-sans text-[13px] md:text-sm leading-relaxed text-neutral-600">
              {storyPages[page].text}
            </p>
          </div>

          {/* Controls */}
          <div className="flex justify-between items-center pt-6 mt-6 border-t border-neutral-200">
            <button
              onClick={prev}
              className={`p-2 transition-colors ${
                page === 0
                  ? "invisible"
                  : "hover:text-rose-400"
              }`}
            >
              <ChevronLeft size={22} />
            </button>

            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-40">
              {page + 1} / {storyPages.length}
            </span>

            <button
              onClick={next}
              className={`p-2 transition-colors ${
                page === storyPages.length - 1
                  ? "invisible"
                  : "hover:text-rose-400"
              }`}
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Heart */}
      {page === storyPages.length - 1 && (
        <div className="fixed bottom-8 animate-bounce">
          <Heart size={28} className="text-rose-400 fill-rose-400" />
        </div>
      )}
    </main>
  );
}
