import Image from "next/image"
import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon, GraduationCapIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { cn } from "@/lib/utils"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { IconTile } from "@/components/ui/icon-tile"
import { Separator } from "@/components/ui/separator"
import { Tag } from "@/components/ui/tag"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/collapsible-animated"
import { Markdown } from "@/components/markdown"
import { TagMarquee } from "@/components/tag-marquee"
import { TimelineProgress } from "@/components/timeline-progress"
import type { Education } from "@/features/portfolio/types/education"

export function EducationItem({ item }: { item: Education }) {
  const start = item.period?.start
  const end = item.period?.end
  const isOngoing = !end

  return (
    <div className="group/education-item relative">
      <div className="relative before:absolute before:top-0 before:bottom-2.5 before:left-3 before:w-px before:bg-border">
        <TimelineProgress className="left-3" />
        <Collapsible defaultOpen={item.isExpanded} disabled={!item.description}>
          <CollapsibleTrigger
            className={cn(
              "group block w-full text-left",
              "relative isolate before:absolute before:-top-1 before:-right-1 before:-bottom-1.5 before:left-7 before:-z-1 before:rounded-md",
              "outline-none focus-visible:before:inset-ring-2 focus-visible:before:inset-ring-ring/50",
              "data-disabled:before:content-none"
            )}
          >
            <div className="relative z-1 mb-1 flex items-start gap-3 text-base">
              {item.schoolLogo ? (
                <div className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border border-line bg-background">
                  <Image
                    src={item.schoolLogo}
                    alt={`${item.school} logo`}
                    width={24}
                    height={24}
                    quality={100}
                    className="size-full object-contain grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-hover/education-item:grayscale-0"
                    unoptimized
                    aria-hidden
                  />
                </div>
              ) : (
                <IconTile>
                  <GraduationCapIcon />
                </IconTile>
              )}

              <div className="flex-1">
                <h3 className="font-medium text-balance">
                  {item.schoolWebsite ? (
                    <a
                      className="link"
                      href={addQueryParams(item.schoolWebsite, UTM_PARAMS)}
                      target="_blank"
                      rel="noopener"
                    >
                      {item.school}
                    </a>
                  ) : (
                    item.school
                  )}
                </h3>
                {item.campus && (
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {item.campus}
                  </p>
                )}
              </div>

              <div className="shrink-0 text-muted-foreground group-data-disabled:hidden [&_svg]:h-lh [&_svg]:w-4">
                <CollapsibleChevronsUpDownIcon duration={0.15} />
              </div>
            </div>

            <dl className="flex flex-wrap items-center gap-x-2 pl-9 text-sm text-muted-foreground">
              {start && (
                <div>
                  <dt className="sr-only">Study period</dt>
                  <dd className="flex items-center gap-0.5 tabular-nums">
                    <span>{start}</span>
                    <span className="font-mono">—</span>
                    {isOngoing ? <span>Present</span> : <span>{end}</span>}
                    {item.graduated && (
                      <span className="ml-1.5 text-muted-foreground">
                        · Graduated
                      </span>
                    )}
                  </dd>
                </div>
              )}

              {item.degree && (
                <>
                  {start && (
                    <Separator
                      className="data-vertical:h-4 data-vertical:self-center"
                      orientation="vertical"
                      aria-hidden
                    />
                  )}

                  <div>
                    <dt className="sr-only">Degree</dt>
                    <dd>{item.degree}</dd>
                  </div>
                </>
              )}

              {item.fieldOfStudy && (
                <>
                  <Separator
                    className="data-vertical:h-4 data-vertical:self-center"
                    orientation="vertical"
                    aria-hidden
                  />

                  <div>
                    <dt className="sr-only">Field of study</dt>
                    <dd>{item.fieldOfStudy}</dd>
                  </div>
                </>
              )}
            </dl>
          </CollapsibleTrigger>

          <CollapsibleContent className="overflow-hidden">
            {item.description && (
              <div className="typeset typeset-description pt-3 pb-1 pl-9">
                <Markdown>{item.description}</Markdown>
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>

        {Array.isArray(item.skills) &&
          item.skills.length > 0 &&
          (item.skills.length > 8 ? (
            <TagMarquee items={item.skills} className="pt-3 pl-9" />
          ) : (
            <ul className="flex flex-wrap gap-1.5 pt-3 pl-9">
              {item.skills.map((skill, index) => (
                <li key={index} className="flex">
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          ))}
      </div>

      {item.certificateUrl && (
        <a
          className="mt-3 ml-9 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          href={item.certificateUrl}
          target="_blank"
          rel="noopener"
        >
          View certificate
          <ArrowUpRightIcon className="size-3.5" aria-hidden />
        </a>
      )}
    </div>
  )
}
