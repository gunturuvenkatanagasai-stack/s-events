import React, { useState } from 'react';
import { X, Check, Minus, Sparkles, Building2, Utensils, Camera, Music, Home } from 'lucide-react';
import { packagesData } from '../../data/packages';

interface PackageComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PackageComparisonModal: React.FC<PackageComparisonModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-5xl bg-obsidian-900 border border-gold-500/30 rounded-3xl shadow-luxury overflow-hidden my-6">
        
        {/* Header */}
        <div className="p-4 bg-obsidian-950 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gold-400 font-bold text-xs">
            <Sparkles className="w-4 h-4" />
            <span>PACKAGE COMPARISON MATRIX</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-ivory-100/50 hover:text-ivory-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Matrix Table */}
        <div className="p-6 overflow-x-auto text-xs font-sans">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gold-500/30">
                <th className="p-3 text-gold-400 font-serif font-bold text-sm w-1/4">Inclusions & Features</th>
                {packagesData.map(pkg => (
                  <th key={pkg.id} className="p-3 text-center w-1/4">
                    <div className="font-serif font-bold text-sm text-ivory-100">{pkg.name}</div>
                    <div className="font-mono text-gold-400 text-xs mt-1">Starting ₹{pkg.startingPrice.toLocaleString()}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/10 text-ivory-100/80">
              
              <tr>
                <td className="p-3 font-semibold text-gold-300">Included Guest Capacity</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center font-mono">{pkg.inclusions.guestCapacity}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Venue Hall Access</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">{pkg.inclusions.venue}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Catering Menu Tier</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">{pkg.inclusions.catering}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Decoration & Stage</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">{pkg.inclusions.decoration}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Photography Crew</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">{pkg.inclusions.photography}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Entertainment & Sound</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">{pkg.inclusions.entertainment}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Accommodation Rooms</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">{pkg.inclusions.accommodation}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-gold-300">Action</td>
                {packagesData.map(pkg => (
                  <td key={pkg.id} className="p-3 text-center">
                    <a
                      href="/book"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-[11px] uppercase block hover:bg-gold-400 transition"
                    >
                      Select Plan
                    </a>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
