'use client';

import Link from 'next/link';
import { useUI } from '@/context/UIContext';

interface LoadingLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function LoadingLink({ href, children, className }: LoadingLinkProps) {
  const { showLoader } = useUI();

  const handleClick = () => {
    showLoader('navigation');
  };

  return (
    <Link 
      href={href} 
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}