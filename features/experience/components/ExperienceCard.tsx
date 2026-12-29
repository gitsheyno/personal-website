import { Calendar, ChevronDown, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Experience } from "../experience.types";

interface ExperienceCardProps {
  experience: Experience;
  isExpanded: boolean;
  onToggle: () => void;
}

export function ExperienceCard({
  experience,
  isExpanded,
  onToggle,
}: ExperienceCardProps) {
  return (
    <article className="relative">
      <div className="absolute top-8 left-[1.05rem] hidden md:block">
        <div
          className="h-2.5 w-2.5 rounded-full border-2 border-[#0b0b0d]"
          style={{ backgroundColor: experience.color }}
        />
      </div>

      <div className="md:ml-14">
        <Card className="site-panel overflow-hidden rounded-none transition-colors duration-300 hover:border-white/40">
          <CardContent className="p-5 sm:p-6 md:p-8">
            <button
              type="button"
              onClick={onToggle}
              className="group w-full rounded-sm text-left"
              aria-expanded={isExpanded}
              aria-controls={`${experience.id}-details`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-4 flex items-center gap-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-sm border border-white/10 text-lg font-bold text-site-text"
                      style={{ backgroundColor: experience.color }}
                    >
                      {experience.img ? (
                        <Image
                          src={experience.img}
                          width={100}
                          height={100}
                          sizes="48px"
                          quality={85}
                          alt={`${experience.company} logo`}
                          loading="lazy"
                          className={`h-full w-full rounded-lg ${
                            experience.imageFit === "contain"
                              ? "bg-white object-contain p-1.5"
                              : "object-cover"
                          }`}
                        />
                      ) : (
                        <span>{experience.company.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.025em] text-site-text transition-colors group-hover:text-site-accent md:text-2xl">
                        {experience.company}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-site-subtle md:text-base">
                        {experience.position}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-site-muted sm:flex-row sm:gap-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{experience.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{experience.period}</span>
                    </div>
                  </div>
                </div>
                <span className="mt-1 flex-shrink-0 border border-white/30 p-2 transition-colors group-hover:border-white/50">
                  <ChevronDown
                    className={`h-5 w-5 transition-all duration-500 ease-out group-hover:text-cyan-400 motion-reduce:transition-none ${
                      isExpanded
                        ? "rotate-180 text-site-accent"
                        : "rotate-0 text-site-muted"
                    }`}
                  />
                </span>
              </div>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-in-out motion-reduce:transition-none ${
                isExpanded
                  ? "mt-6 grid-rows-[1fr] opacity-100"
                  : "mt-0 grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={!isExpanded}
            >
              <div className="overflow-hidden">
                <div
                  id={`${experience.id}-details`}
                  className="space-y-8 border-t border-white/10 pt-7"
                >
                  <div>
                    <h4 className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-site-subtle uppercase">
                      <Star
                        className="h-4 w-4"
                        style={{ color: experience.color }}
                      />
                      Key Achievements
                    </h4>
                    <ul className="space-y-3">
                      {experience.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex gap-3 text-sm leading-7 text-site-muted md:text-[0.95rem]"
                        >
                          <span
                            className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                            style={{ backgroundColor: experience.color }}
                          />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-4 text-xs font-semibold tracking-[0.14em] text-site-subtle uppercase">
                      Technologies & Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((technology) => (
                        <Badge
                          key={technology}
                          variant="outline"
                          className="rounded-none border-white/15 bg-transparent px-2.5 py-1 text-xs font-medium text-site-muted transition-colors hover:border-white/30 hover:bg-white/5"
                          style={{
                            borderLeftColor: experience.color,
                          }}
                        >
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </article>
  );
}
