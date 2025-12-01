import React from 'react';

type UserCardProps = {
  name: string;
  email: string;
};

export default function UserCard({ name, email }: UserCardProps) {
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
      <div className="md:flex">
        <div className="md:shrink-0">
          <div className="h-48 w-full bg-gradient-to-br from-blue-500 to-green-300 md:h-full md:w-48 flex items-center justify-center">
            <span className="text-white text-6xl font-bold">
              {name.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-cyan-500 font-semibold">
            Profil utilisateur
          </div>
          <h1 className="block mt-1 text-2xl leading-tight font-bold text-black">
            {name}
          </h1>
          <p className="mt-2 text-gray-500">{email}</p>
        </div>
      </div>
    </div>
  );
}