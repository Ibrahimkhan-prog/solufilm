import Image from "next/image";
import Reveal from "./reveal";
import { urlFor } from "@/lib/sanity";

type TeamMember = {
  name?: string;
  role?: string;
  photo?: any;
};

export default function AboutTeam({
  heading,
  members,
}: {
  heading?: string;
  members?: TeamMember[];
}) {
  if (!members?.length) return null;

  return (
    <section className="border-t border-anthracite-line bg-anthracite-raised">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-off-white">
            {heading || "Meet the team"}
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {members.map((member, i) => (
            <Reveal key={i} delay={i * 75}>
              <div className="card-surface rounded-2xl border border-anthracite-line bg-anthracite overflow-hidden">
                <div className="relative aspect-[4/5] w-full">
                  {member.photo ? (
                    <Image
                      src={urlFor(member.photo).width(600).height(750).url()}
                      alt={member.name || "Team member"}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-anthracite-line" />
                  )}
                </div>
                <div className="p-4">
                  {member.name && (
                    <p className="font-semibold text-off-white">{member.name}</p>
                  )}
                  {member.role && (
                    <p className="text-sm text-silver mt-0.5">{member.role}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
