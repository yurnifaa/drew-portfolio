"use client";

import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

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
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 drop-shadow-xl/60 w-full flex flex-col gap-5 overflow-hidden">
      
      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-zinc-800/50 pb-3">
        <h2 className="text-xl text-red-500 font-black flex items-center gap-2">
          <Award size={20} strokeWidth={2.5} className="text-red-500/70" />
          Badges & Certifications
        </h2>
        <span className="text-xs font-medium text-red-500 bg-zinc-800 px-2 py-1 rounded-md">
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
            className="group relative flex flex-col p-4 bg-zinc-800/40 hover:bg-red-950/20 border border-zinc-700/50 hover:border-red-500/50 rounded-xl transition-all duration-300 ease-in-out"
          >
            <div className="w-full h-40 mb-4 bg-white rounded-lg p-3 flex items-center justify-center relative overflow-hidden">
              <img 
                src={badge.imageUrl} 
                alt={`${badge.name} Badge`}
                className="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            {/* Badge Details */}
            <div className="w-full flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-zinc-200 leading-snug group-hover:text-red-400 transition-colors duration-300">
                {badge.name}
              </h3>
              <p className="text-xs text-zinc-400">
                Earned {badge.earnedDate}
              </p>
            </div>

            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900/80 p-1.5 rounded-md backdrop-blur-sm shadow-lg border border-red-500/30">
              <ExternalLink className="w-4 h-4 text-red-400" />
            </div>
          </a>
        ))}
      </div>
        
    </section>
  );
}