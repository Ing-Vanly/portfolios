import { USER } from "@/features/portfolio/data/user"

import { CoverSpotlight } from "./cover-spotlight"
import { ProfileTaglines } from "./profile-taglines"
import { PronounceMyName } from "./pronounce-my-name"

export function ProfileHeader() {
  return (
    <div className="screen-line-top screen-line-bottom overflow-y-clip border-x border-x-line after:z-1">
      <div className="relative">
        <img
          src={USER.coverImage}
          alt=""
          className="block h-36 w-full object-cover select-none sm:h-48"
        />
        <div className="pointer-events-none absolute inset-0 inset-ring-1 inset-ring-black/10 dark:inset-ring-white/10" />
        <CoverSpotlight />
      </div>

      <div className="relative flex flex-col gap-4 px-4 pb-4 sm:flex-row sm:items-end sm:gap-5">
        <div className="-mt-12 shrink-0 sm:-mt-14">
          <div className="relative size-24 overflow-hidden rounded-full border-4 border-background bg-background sm:size-28">
            <img
              className="block size-full object-cover select-none dark:hidden"
              src={USER.avatarOutline}
              alt="Avatar outline style"
            />
            <img
              className="hidden size-full object-cover select-none dark:block"
              src={USER.avatarMonochrome}
              alt="Avatar monochrome style"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 pb-1">
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-4xl/none font-medium tracking-tight sm:text-5xl/none">
              {USER.displayName}
              <span className="text-accent">.</span>
            </h1>

            {USER.namePronunciationUrl && (
              <PronounceMyName
                namePronunciationUrl={USER.namePronunciationUrl}
              />
            )}
          </div>

          <ProfileTaglines className="mt-2 h-6 pt-0.5 pl-0">
            {USER.taglines}
          </ProfileTaglines>
        </div>
      </div>
    </div>
  )
}
