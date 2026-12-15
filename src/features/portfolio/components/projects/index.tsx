import { CollapsibleList } from "@/components/collapsible-list"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { PROJECTS } from "@/features/portfolio/data/projects"

import { ProjectItem } from "./project-item"

const ID = "projects"

export function Projects() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Projects</a>
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      {PROJECTS.length === 0 ? (
        <PanelContent>
          <p className="text-sm text-muted-foreground">
            Selected work is on the way. Check back soon.
          </p>
        </PanelContent>
      ) : (
        <CollapsibleList
          items={PROJECTS}
          max={4}
          renderItem={(item, index) => (
            <ProjectItem
              project={item}
              direction={index % 2 === 0 ? "left" : "right"}
            />
          )}
        />
      )}
    </Panel>
  )
}
