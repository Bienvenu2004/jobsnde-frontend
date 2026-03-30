import React from 'react';
import * as Icons from 'lucide-react';

interface CategoryCardProps {
  icon: keyof typeof Icons;
  title: string;
  jobCount: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ icon, title, jobCount }) => {
  const IconComponent = Icons[icon] as React.ElementType;

  return (
    <div className="bg-card-bg p-6 rounded-2xl border border-slate-200 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center">
      <div className="w-12 h-12 bg-primary-blue/10 rounded-xl flex items-center justify-center mb-4 text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors">
        {IconComponent && <IconComponent size={24} />}
      </div>
      <h3 className="text-text-primary font-bold text-lg mb-1">{title}</h3>
      <p className="text-text-secondary text-sm">{jobCount} Jobs</p>
    </div>
  );
};

export default CategoryCard;
