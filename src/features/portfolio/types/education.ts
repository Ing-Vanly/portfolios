export type Education = {
  id: string
  school: string
  /** Public URL of the school website. */
  schoolWebsite?: string
  /** Campus name shown under the school title. */
  campus?: string
  /** Optional URL (external or /public path) to a certificate or transcript. */
  certificateUrl?: string
  /** Show a "Graduated" marker next to the end date. */
  graduated?: boolean
  /** School logo image URL or path under /public. */
  schoolLogo?: string
  degree?: string
  fieldOfStudy?: string
  period?: {
    start: string
    end?: string
  }
  description?: string
  skills?: string[]
  isExpanded?: boolean
}
