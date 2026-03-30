import React from 'react';
import { MapPin, DollarSign, Clock, Briefcase } from 'lucide-react';

interface JobCardProps {
  logo?: string;
  companyName: string;
  title: string;
  salary?: string;
  location: string;
  type: 'Full-time' | 'Freelance' | 'Internship' | 'Part-time';
  tags?: string[];
  isSmall?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ 
  logo, 
  companyName, 
  title, 
  salary, 
  location, 
  type, 
  tags, 
  isSmall = false 
}) => {
  if (isSmall) {
    return (
      <div className="bg-card-bg p-4 rounded-2xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-all duration-300 min-w-[300px]">
        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
          {logo ? (
            <img src={logo} alt={companyName} className="w-full h-full object-cover" />
          ) : (
            <Briefcase size={20} className="text-primary-blue" />
          )}
        </div>
        <div className="overflow-hidden">
          <h4 className="font-bold text-text-primary truncate">{title}</h4>
          <p className="text-secondary-blue text-sm truncate">{companyName}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card-bg p-6 rounded-2xl border border-slate-200 hover:border-primary-green/30 hover:shadow-lg transition-all duration-300 group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 border border-slate-50">
            {logo ? (
              <img src={logo} alt={companyName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-primary-blue font-bold text-xl">{companyName.charAt(0)}</span>
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-text-primary group-hover:text-primary-blue transition-colors">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-text-secondary">
              <span className="text-secondary-blue font-semibold">{companyName}</span>
              <span className="flex items-center gap-1">
                <MapPin size={14} className="text-primary-green" /> {location}
              </span>
              {salary && (
                <span className="flex items-center gap-1">
                  <DollarSign size={14} className="text-primary-green" /> {salary}
                </span>
              )}
            </div>
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-text-muted px-2 py-0.5 bg-slate-50 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 shrink-0">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight ${
            type === 'Freelance' ? 'bg-orange-100 text-orange-600' :
            type === 'Internship' ? 'bg-purple-100 text-purple-600' :
            type === 'Full-time' ? 'bg-green-100 text-green-600' :
            'bg-blue-100 text-blue-600'
          }`}>
            {type}
          </span>
          <button className="bg-primary-green hover:bg-accent-green text-white px-6 py-2 rounded-xl font-bold transition-all shadow-md">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
