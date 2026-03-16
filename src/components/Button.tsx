import React from 'react';

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'subtle';
  children: React.ReactNode;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ variant, children, onClick }) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium min-h-[46px] min-w-[44px]';
  const variants = {
    primary: 'bg-cyan text-black-pearl',
    secondary: 'bg-watermelon text-white',
    subtle: 'bg-transparent text-cyan border border-cyan',
  };

  return (
    <button className={`${baseClasses} ${variants[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;