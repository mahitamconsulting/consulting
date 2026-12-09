import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mt-breadcrumbs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="mt-breadcrumb-item">
            {idx > 0 && <ChevronRight size={14} className="mt-breadcrumb-sep" />}
            {isLast || !item.to ? (
              <span aria-current={isLast ? 'page' : undefined} className="mt-breadcrumb-current">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="mt-breadcrumb-link">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
