"use client";

import { useState } from "react";

/**
 * Profile Image Component
 * Displays user's profile image with fallback to initials
 */
export default function ProfileImage({ user }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const initials = (user.name || user.email || "U").charAt(0).toUpperCase();

  return (
    <div className="flex items-center">
      {user.image && !imageError ? (
        <img
          src={user.image}
          alt={`${user.name || user.email}'s profile`}
          className="h-7 w-7 rounded-full object-cover"
          onError={handleImageError}
        />
      ) : (
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DCE5DF] text-[11px] font-semibold text-[#303B33]">
          {initials}
        </div>
      )}
    </div>
  );
}
