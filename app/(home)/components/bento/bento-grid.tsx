import { AlertMock } from "./alert-mock"
import { BentoTile } from "./bento-tile"
import { CalendarMock } from "./calendar-mock"
import { CodeMock } from "./code-mock"
import { PlayerMock } from "./player-mock"
import { ProjectsPhone } from "./projects-phone"
import { SettingsPhone } from "./settings-phone"
import { TeamMock } from "./team-mock"

export function BentoGrid() {
  return (
    <section className="grid grid-flow-dense gap-4 sm:grid-cols-2 xl:grid-cols-6 xl:grid-rows-[18rem_18rem_18rem]">
      <BentoTile
        label="Tab View, Search & Segmented Control"
        href="/docs/components/ios/tab-view"
        className="sm:col-span-2 xl:col-span-2 xl:row-span-2"
      >
        <ProjectsPhone />
      </BentoTile>
      <BentoTile
        label="Card & Progress View"
        href="/docs/components/ios/card"
        className="xl:col-span-2"
      >
        <PlayerMock />
      </BentoTile>
      <BentoTile
        label="Form"
        href="/docs/components/ios/form"
        className="sm:col-span-2 xl:col-span-2 xl:row-span-2"
      >
        <SettingsPhone />
      </BentoTile>
      <BentoTile
        label="Alert & Toast"
        href="/docs/components/ios/alert"
        className="xl:col-span-2"
      >
        <AlertMock />
      </BentoTile>
      <BentoTile
        label="Avatar & Badge"
        href="/docs/components/ios/avatar"
        className="xl:col-span-2"
      >
        <TeamMock />
      </BentoTile>
      <BentoTile
        label="One-Time Code Field"
        href="/docs/components/ios/one-time-code-field"
        className="xl:col-span-2"
      >
        <CodeMock />
      </BentoTile>
      <BentoTile
        label="Date Picker"
        href="/docs/components/ios/date-picker"
        className="sm:col-span-2 xl:col-span-2"
      >
        <CalendarMock />
      </BentoTile>
    </section>
  )
}
