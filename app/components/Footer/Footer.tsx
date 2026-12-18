"use client";
import { useEffect, useState } from "react";

function Footer() {
  const [fullYear, setFullYear] = useState<number | undefined>(undefined);

  useEffect(() => {
    setFullYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="flex items-center border h-15">
      <div className="flex justify-between border mx-8 w-full">
        © {fullYear}
        <a href="!#">Repo</a>
      </div>
    </footer>
  );
}
export { Footer };
