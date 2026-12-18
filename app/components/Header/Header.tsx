import Link from "next/link";

function Header() {
  return (
    <nav className="border flex items-center w-full h-[60px] pl-[10px]  ">
      <div className=" w-full flex justify-between">
        <p>Weather</p>
        <div className="flex  gap-x-[15px] pr-[10px]">
          <Link className="hover:text-blue-500" href="/">
            Home
          </Link>
          <Link className="hover:text-blue-500" href="/About">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}

export { Header };
