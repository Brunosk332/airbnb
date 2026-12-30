import Link from "next/link";
import Image from "next/image";
export function Logo() {
  return (
    <div className="flex items-center m-2">
      <Link href="/" className="flex items-center gap-1.5">
        <Image src="/img/earthbnb-logo.png" alt="Earthbnb" width={38} height={38} />
        <span className="hidden min-[900px]:block text-xl font-bold text-green-700">
          earthbnb
        </span>
      </Link>
    </div>
  );
}
