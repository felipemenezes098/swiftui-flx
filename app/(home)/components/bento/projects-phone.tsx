/* eslint-disable @next/next/no-img-element */
import { Folder, House, Plus, Search, User } from "lucide-react"

import {
  IPhone,
  IPhoneContent,
  IPhoneHomeIndicator,
  IPhoneIsland,
  IPhoneScreen,
  IPhoneStatusBar,
} from "@/components/core/iphone"
import { cn } from "@/lib/utils"

const projects = [
  { name: "Design System", detail: "12 components", badge: "Beta" },
  { name: "Marketing Site", detail: "Updated yesterday", badge: "Draft" },
]

const members = [
  "https://github.com/shadcn.png",
  "https://github.com/felipemenezes098.png",
  "https://github.com/peduarte.png",
]

const tabs = [
  { icon: House, name: "Home", active: false },
  { icon: Folder, name: "Projects", active: true },
  { icon: User, name: "Profile", active: false },
]

export function ProjectsPhone() {
  return (
    <IPhone className="shadow-2xl shadow-black/10">
      <IPhoneScreen className="bg-background">
        <IPhoneIsland />
        <IPhoneStatusBar />
        <IPhoneContent className="flex flex-col gap-3 px-3 pt-2">
          <div className="flex items-center justify-between">
            <p className="text-[20px] font-bold tracking-tight text-foreground">
              Projects
            </p>
            <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Plus className="size-3.5" />
            </span>
          </div>
          <span className="flex h-7 items-center gap-1.5 rounded-[calc(var(--radius)*0.6)] bg-muted px-2 text-[10px] text-muted-foreground">
            <Search className="size-3" />
            Search
          </span>
          <div className="grid grid-cols-2 rounded-[calc(var(--radius)*0.6)] bg-muted p-0.5 text-[10px] font-medium">
            <span className="rounded-[calc(var(--radius)*0.5)] bg-background py-1 text-center text-foreground shadow-sm">
              Active
            </span>
            <span className="py-1 text-center text-muted-foreground">
              Archived
            </span>
          </div>
          <div className="flex flex-col gap-2.5 rounded-[var(--radius)] bg-primary p-3 text-primary-foreground">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold">Mobile App</p>
                <p className="text-[9px] opacity-70">Due Friday</p>
              </div>
              <div className="flex -space-x-1.5">
                {members.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="size-5 rounded-full object-cover ring-2 ring-primary"
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="h-1 overflow-hidden rounded-full bg-primary-foreground/20">
                <span className="block h-full w-[72%] rounded-full bg-primary-foreground" />
              </span>
              <span className="text-[8px] tabular-nums opacity-70">
                72% complete
              </span>
            </div>
          </div>
          <div className="divide-y divide-border rounded-[var(--radius)] border border-border bg-card">
            {projects.map((project) => (
              <div
                key={project.name}
                className="flex items-center gap-2.5 px-2.5 py-2"
              >
                <div className="flex-1">
                  <p className="text-[11px] font-medium text-foreground">
                    {project.name}
                  </p>
                  <p className="text-[9px] text-muted-foreground">
                    {project.detail}
                  </p>
                </div>
                <span className="rounded-full border border-border px-1.5 py-0.5 text-[8px] text-muted-foreground">
                  {project.badge}
                </span>
              </div>
            ))}
          </div>
        </IPhoneContent>
        <div className="flex justify-around border-t border-border px-3 pt-1.5 pb-5">
          {tabs.map((tab) => (
            <span
              key={tab.name}
              className={cn(
                "flex flex-col items-center gap-0.5 text-[8px] font-medium",
                tab.active && "text-foreground",
                !tab.active && "text-muted-foreground"
              )}
            >
              <tab.icon className="size-3.5" />
              {tab.name}
            </span>
          ))}
        </div>
        <IPhoneHomeIndicator className="opacity-30" />
      </IPhoneScreen>
    </IPhone>
  )
}
