import React from 'react';
import { Camera, Heart, UserCheck } from 'lucide-react';

interface TeamMember {
  name: string;
  role: 'Shoot Lead' | 'Happiness Manager';
  experience: string;
  image: string;
  description: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Ravi Teja',
    role: 'Shoot Lead',
    experience: '8+ Years • 140 Weddings',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    description: 'Runs your Creative Crunch Call, leads every event of your wedding, and signs off the family photo list before day one. The same face at Haldi and reception.',
  },
  {
    name: 'Nikhitha Rao',
    role: 'Shoot Lead',
    experience: '7+ Years • 110 Weddings',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    description: 'Specialises in candid bridal portraits and unposed emotional family moments. Patient, calm, and respected across South Indian ceremonies.',
  },
  {
    name: 'Sreevidhya',
    role: 'Happiness Manager',
    experience: '6+ Years • Client Success',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
    description: 'Your single point of contact from booking to physical album delivery. Keeps you updated on timeline dates, bills, and deliveries before you even think to ask.',
  },
];

export const TeamSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <UserCheck className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              WHO WILL BE AT YOUR WEDDING
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Named Leads. <span className="font-serif-italic text-[#e4d5b7]">Consistent Crew.</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Not a wall of anonymous headshots. These are the lead directors and client managers assigned to your celebration.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              data-reveal
              style={{ '--i': idx } as React.CSSProperties}
              className="p-8 rounded-[28px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all duration-300"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mb-6 border-2 border-[#e4d5b7]/50 shadow-xl mx-auto md:mx-0">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>

              <span className="px-3 py-1 rounded-full bg-[#e4d5b7]/15 text-[#e4d5b7] text-[10px] font-mono-readout font-bold uppercase tracking-wider mb-3 inline-block">
                {member.role}
              </span>

              <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
              <span className="text-xs font-mono-readout text-neutral-500 block mb-4">{member.experience}</span>

              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
