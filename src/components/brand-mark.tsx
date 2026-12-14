import { MARK_HEIGHT, MARK_PATH, MARK_WIDTH } from "./brand-mark-paths"

export function BrandMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`}
      aria-hidden
      {...props}
    >
      <path fill="currentColor" d={MARK_PATH} />
    </svg>
  )
}

export function getMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 ${MARK_WIDTH} ${MARK_HEIGHT}"><path fill="currentColor" d="${MARK_PATH}"/></svg>`
}
