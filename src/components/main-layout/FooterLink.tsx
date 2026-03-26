import Link from 'next/link';
import React from 'react';

type FooterLinkProps = {
  href: string;
  label: string;
  className?: string;
};

const FooterLink: React.FC<FooterLinkProps> = ({ href, label, className }) => {
  return (
    <Link
      href={href}
      className={`font-sans font-normal text-white transition-all duration-500 hover:text-[#EEB537] ${className || ''}`}
    >
      {label}
    </Link>
  );
};

export default FooterLink;
