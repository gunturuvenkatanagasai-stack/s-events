import React, { useState } from 'react';
import { Calendar, CheckSquare, Square, Sparkles, CheckCircle2, Clock, Crown, Flame } from 'lucide-react';
import { useBookingContext } from '../../context/BookingContext';
import { brideEntryOptions, groomEntryOptions } from '../../data/planners';
import { SectionHeading } from '../ui/SectionHeading';

export const WeddingPlannerModule: React.FC = () => {
  const { tasks, toggleTask, eventCountdownDate, setEventCountdownDate } = useBookingContext();
  const [activeStage, setActiveStage] = useState<string>('All');
  const [selectedBrideEntry, setSelectedBrideEntry] = useState(brideEntryOptions[0].id);
  const [selectedGroomEntry, setSelectedGroomEntry] = useState(groomEntryOptions[0].id);

  const stages = ['All', '12 Months', '10 Months', '6 Months', '3 Months', '1 Month', '1 Week', 'Event Day'];

  const filteredTasks = activeStage === 'All' ? tasks : tasks.filter(t => t.stage === activeStage);
  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="py-12 px-4 md:px-6 bg-obsidian-900 rounded-3xl border border-gold-500/30 shadow-luxury my-12 font-sans">
      
      <SectionHeading
        badge="SMART EVENT PLANNER"
        title="12-Month Interactive Wedding Timeline & Checklist"
        subtitle="Track milestones, checklist progress, bride/groom entries, and event countdown date with live LocalStorage persistence."
      />

      {/* Countdown & Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Progress Bar Box */}
        <div className="p-6 rounded-2xl bg-obsidian-800 border border-gold-500/20">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">CHECKLIST PROGRESS</span>
            <span className="font-mono text-sm font-bold text-ivory-100">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-obsidian-950 overflow-hidden mb-3">
            <div 
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 shadow-gold-glow transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-ivory-100/60">
            {completedCount} of {tasks.length} wedding tasks completed.
          </p>
        </div>

        {/* Event Date Picker Box */}
        <div className="p-6 rounded-2xl bg-obsidian-800 border border-gold-500/20">
          <div className="text-xs font-bold text-gold-400 uppercase tracking-widest mb-2">MY WEDDING DATE</div>
          <input 
            type="date"
            value={eventCountdownDate}
            onChange={(e) => setEventCountdownDate(e.target.value)}
            className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-2.5 text-xs text-gold-300 font-mono outline-none"
          />
          <p className="text-[11px] text-ivory-100/60 mt-2">Saved automatically to your customer portal</p>
        </div>

        {/* Quick Advice Box */}
        <div className="p-6 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center gap-3">
          <Crown className="w-8 h-8 text-gold-400 shrink-0" />
          <div className="text-xs">
            <div className="font-bold text-ivory-100 mb-1">Founder's Planner Advice</div>
            <p className="text-ivory-100/70 text-[11px]">
              Book S EVENTS Nizam Ballroom or Imperial Convention 6 to 10 months ahead for auspicious dates.
            </p>
          </div>
        </div>

      </div>

      {/* Stage Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6 text-xs">
        {stages.map(stage => (
          <button
            key={stage}
            onClick={() => setActiveStage(stage)}
            className={`px-3.5 py-1.5 rounded-xl border font-semibold transition ${
              activeStage === stage ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
            }`}
          >
            {stage}
          </button>
        ))}
      </div>

      {/* Task List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-12">
        {filteredTasks.map(task => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-start gap-3 ${
              task.completed 
                ? 'border-green-500/30 bg-green-950/10 text-ivory-100/50' 
                : 'border-gold-500/15 bg-obsidian-800/80 text-ivory-100 hover:border-gold-500/30'
            }`}
          >
            <div className="mt-0.5 shrink-0 text-gold-400">
              {task.completed ? <CheckSquare className="w-4 h-4 text-green-400" /> : <Square className="w-4 h-4" />}
            </div>
            <div className="flex-1 text-xs">
              <div className={`font-semibold ${task.completed ? 'line-through' : ''}`}>{task.task}</div>
              <div className="flex items-center gap-2 mt-1 text-[10px] text-gold-400/80">
                <span>{task.stage}</span>
                <span>•</span>
                <span>{task.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bride Entry & Groom Entry Concepts */}
      <div className="pt-8 border-t border-gold-500/20">
        <h4 className="font-serif text-xl font-bold text-gold-400 text-center mb-6">
          Bride & Groom Royal Entry Concepts
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Bride Entry Options */}
          <div>
            <div className="text-xs font-bold text-gold-400 uppercase mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Bride Entry Styles</span>
            </div>
            <div className="space-y-3">
              {brideEntryOptions.map(opt => (
                <div
                  key={opt.id}
                  onClick={() => setSelectedBrideEntry(opt.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedBrideEntry === opt.id ? 'border-gold-500 bg-gold-500/15 text-gold-300' : 'border-gold-500/10 bg-obsidian-800'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs text-ivory-100">{opt.name}</div>
                    <div className="text-[11px] text-ivory-100/60">{opt.desc}</div>
                  </div>
                  <div className="font-mono text-xs font-bold text-gold-400">₹{opt.estPrice.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Groom Entry Options */}
          <div>
            <div className="text-xs font-bold text-gold-400 uppercase mb-3 flex items-center gap-1.5">
              <Crown className="w-4 h-4" />
              <span>Groom Entry Styles</span>
            </div>
            <div className="space-y-3">
              {groomEntryOptions.map(opt => (
                <div
                  key={opt.id}
                  onClick={() => setSelectedGroomEntry(opt.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedGroomEntry === opt.id ? 'border-gold-500 bg-gold-500/15 text-gold-300' : 'border-gold-500/10 bg-obsidian-800'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs text-ivory-100">{opt.name}</div>
                    <div className="text-[11px] text-ivory-100/60">{opt.desc}</div>
                  </div>
                  <div className="font-mono text-xs font-bold text-gold-400">₹{opt.estPrice.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
