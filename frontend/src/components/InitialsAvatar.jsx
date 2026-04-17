import React from 'react';

const InitialsAvatar = ({ name, className = "w-14 h-14", size = "text-xl" }) => {
  const getInitials = (fullName) => {
    if (!fullName) return '??';
    
    // Remove "Dr. " prefix and clean whitespace
    const cleanName = fullName.replace(/^Dr\.\s+/i, '').trim();
    const parts = cleanName.split(/\s+/);
    
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    } else if (parts.length === 1 && parts[0].length > 0) {
      return parts[0][0].toUpperCase();
    }
    
    return '??';
  };

  const initials = getInitials(name);

  return (
    <div className={`${className} bg-gradient-to-br from-primary/10 to-primary/5 rounded-[inherit] flex items-center justify-center font-black ${size} text-primary border border-primary/10 shadow-inner uppercase italic`}>
      {initials}
    </div>
  );
};

export default InitialsAvatar;
