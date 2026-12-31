import React from 'react';
import Link from 'next/link';
import { FaChevronRight, FaHome } from 'react-icons/fa';

const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav aria-label="Navegação estrutural" className="border-b border-slate-100 bg-slate-50/80">
      <div className="container-site py-3">
        <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
          <li>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-brand-teal"
            >
              <FaHome className="text-xs" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.label} className="inline-flex items-center gap-2">
                <FaChevronRight className="text-[10px] text-slate-400" aria-hidden="true" />
                {isLast || !item.href ? (
                  <span className="font-semibold text-brand-navy" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="font-medium text-slate-600 transition-colors hover:text-brand-teal"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
