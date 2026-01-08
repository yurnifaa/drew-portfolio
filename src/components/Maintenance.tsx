import React from "react";

const Maintenance = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 space-y-4">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-red-500 animate-pulse">
          SYSTEM PAUSED
        </h1>
        <h2 className="text-xl text-gray-300">
          Jana Del Rosario&apos;s Portfolio is under maintenance.
        </h2>
      </div>
      <p className="text-sm text-gray-500 max-w-md">
        I am currently updating my projects and documentation. 
        Please check back later.
      </p>
    </div>
  );
};

export default Maintenance;