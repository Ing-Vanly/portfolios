import {
  WORDMARK_HEIGHT,
  WORDMARK_PATH,
  WORDMARK_WIDTH,
} from "./brand-wordmark-paths"

export function BrandWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox={`0 0 ${WORDMARK_WIDTH} ${WORDMARK_HEIGHT}`}
      aria-hidden
      {...props}
    >
      <path fill="currentColor" d={WORDMARK_PATH} />
    </svg>
  )
}

export function getWordmarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 ${WORDMARK_WIDTH} ${WORDMARK_HEIGHT}"><path fill="currentColor" d="${WORDMARK_PATH}"/></svg>`
}
