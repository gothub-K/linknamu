import DarkModeToggle from "@/components/DarkModeToggle";
import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-10 dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center gap-8">
        <div className="flex w-full justify-end">
          <DarkModeToggle />
        </div>
        <Profile
          name={profile.name}
          bio={profile.bio}
          avatarUrl={profile.avatarUrl}
        />
        <LinkList links={links} />
      </main>
    </div>
  );
}
