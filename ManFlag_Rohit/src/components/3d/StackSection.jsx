import React from "react";

const StackSection = ({ children }) => {
  return (
    <section className="h-screen sticky top-0 w-full">
      <div className="h-screen w-full">
        {children}
      </div>
    </section>
  );
};

export default StackSection;