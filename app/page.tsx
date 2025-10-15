"use client";

import Image from "next/image";
import { LINKS } from "../lib/links";
import LinkItem from "./components/LinkItem";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-10 ">
      {/* hero */}
      <section className="w-full max-w-md">
        <Image
          src="/gdg.svg"
          alt="GDG RBU Logo"
          width={120}
          height={120}
          className="mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold text-center mb-2">
          Google Developers Group
        </h1>
        <p className="text-center text-muted-foreground mb-6 text-xl">
          Empowering students with cutting-edge tech skills, community, and
          resources for a futrue in technology. Join us to learn, build, and
          connect with fellow developers!
        </p>
      </section>

      {/* links */}
      <section className="w-150">
        {LINKS.map((link) => (
          <LinkItem
            key={link.id}
            id={link.id}
            title={link.title}
            logo={link.logo}
            url={link.url}
            description={link.description}
          />
        ))}
      </section>
    </div>
  );
}
