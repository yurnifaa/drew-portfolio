"use client";

import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
<<<<<<< HEAD
=======
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c

interface GoogleSkillBadge {
  id: string;
  name: string;
  earnedDate: string;
  imageUrl: string;
  verifyUrl: string;
}

const BADGES: GoogleSkillBadge[] = [
  {
    id: "25142051",
    name: "BigQuery for Data Analysts",
    earnedDate: "2026",
    imageUrl: "/google-badge.png", 
    verifyUrl: "https://www.skills.google/public_profiles/545666ae-49a0-44b9-b430-58c888120f74/badges/25142051"
  }
];

export default function GoogleBadges() {
  return (
<<<<<<< HEAD
    <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 drop-shadow-none dark:drop-shadow-xl/60 w-full flex flex-col gap-5 overflow-hidden">
=======
    <section className="bg-white/60 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 w-full overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="flex flex-col gap-5 p-6">
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c

      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/50 pb-3">
        <h2 className="text-xl text-black dark:text-red-500 font-black flex items-center gap-2">
          <Award size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
          Badges & Certifications
        </h2>
        <span className="text-xs font-medium text-black dark:text-red-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md">
          {BADGES.length} {BADGES.length === 1 ? 'Badge' : 'Badges'}
        </span>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {BADGES.map((badge) => (
          <a
            key={badge.id}
            href={badge.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col p-4 bg-zinc-100/60 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-red-950/20 border border-zinc-200 dark:border-zinc-700/50 hover:border-black/50 dark:hover:border-red-500/50 rounded-xl transition-all duration-300 ease-in-out"
          >
            <div className="w-full h-40 mb-4 bg-white rounded-lg p-3 flex items-center justify-center relative overflow-hidden">
              <img
                src={badge.imageUrl}
                alt={`${badge.name} Badge`}
                className="w-full h-full object-contain drop-shadow-none dark:drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Badge Details */}
            <div className="w-full flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-200 leading-snug group-hover:text-black dark:group-hover:text-red-400 transition-colors duration-300">
                {badge.name}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Earned {badge.earnedDate}
              </p>
            </div>

            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 dark:bg-zinc-900/80 p-1.5 rounded-md backdrop-blur-sm shadow-lg border border-black/30 dark:border-red-500/30">
              <ExternalLink className="w-4 h-4 text-black dark:text-red-400" />
            </div>
          </a>
        ))}
      </div>
<<<<<<< HEAD
        
=======

      </SpotLightItem>
      </Spotlight>
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
    </section>
  );
}