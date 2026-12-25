import { CollapsibleList } from "@/components/collapsible-list"
import {
  Panel,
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
          {PROJECTS.length > 0 && (
            <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          )}
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      {PROJECTS.length > 0 ? (
        <CollapsibleList
          items={PROJECTS}
          max={3}
          renderItem={(item) => <ProjectItem project={item} />}
        />
      ) : (
        <p className="px-4 py-6 text-sm text-muted-foreground">
          Projects coming soon. I’ll add them here as I learn and build.
        </p>
      )}
    </Panel>
  )
}
