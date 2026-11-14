import { getCompanyBrand } from '../data/demoData';

interface CompanyMarkProps {
  companyName: string;
  size?: 'sm' | 'md' | 'lg';
}

export function CompanyMark({ companyName, size = 'md' }: CompanyMarkProps) {
  const brand = getCompanyBrand(companyName);

  const sizeClasses = {
    sm: 'h-8 w-8 text-xs rounded-md',
    md: 'h-10 w-10 text-sm rounded-lg',
    lg: 'h-12 w-12 text-base rounded-lg',
  }[size];

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center border font-display font-bold tracking-tight ${sizeClasses} ${brand.bgClass} ${brand.textClass} ${brand.borderClass}`}
      aria-hidden="true"
    >
      {brand.shortCode}
    </div>
  );
}
