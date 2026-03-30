import React from 'react';

interface CompanyCardProps {
  logo?: string;
  name: string;
  location?: string;
  openings: number;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ logo, name, location, openings }) => {
  return (
    <div className="bg-card-bg p-6 rounded-2xl border border-slate-200 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center cursor-pointer">
      <div className="w-20 h-20 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center overflow-hidden mb-4 p-4 hover:bg-white transition-colors">
        {logo ? (
          <img src={logo} alt={name} className="w-full h-full object-contain" />
        ) : (
          <span className="text-primary-blue font-extrabold text-2xl">{name.charAt(0)}</span>
        )}
      </div>
      <h3 className="text-text-primary font-bold text-lg leading-tight mb-1">{name}</h3>
      {location && <p className="text-text-muted text-xs mb-3 flex items-center gap-1 uppercase tracking-wider">{location}</p>}
      <span className="text-[10px] uppercase tracking-wider font-bold bg-secondary-blue/10 text-secondary-blue px-3 py-1 rounded-full group-hover:bg-secondary-blue group-hover:text-white transition-colors">
        {openings} Openings
      </span>
    </div>
  );
};

export default CompanyCard;
