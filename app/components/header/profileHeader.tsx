import { Logo } from "./logo";
import { BecomeAnHost } from "./becomeAnHost";
import { MenuButton } from "./menu";
export default function ProfileHeader() {
  return (
    <header className="w-full px-4 md:px-8 py-4 bg-white sm:bg-neutral-100">
      <div className="hidden sm:grid w-full max-w-6xl mx-auto grid-cols-2 items-center">
        <div className="flex justify-start">
          <Logo />
        </div>
        <div className="flex justify-end items-center gap-6">
          <BecomeAnHost />
          <MenuButton />
        </div>
      </div>
    </header>
  );
}