import { Download, Mail, Menu } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"

import { ExternalButtonLink } from "@/components/common/button-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { GitHubIcon } from "@/components/common/github-icon"
import { profile } from "@/data/profile"
import type { NavItem } from "@/types"
import { SectionLink } from "./nav-link"

export function MobileNav({ items, active }: { items: NavItem[]; active: string | null }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu />
          </Button>
        }
      />
      <SheetContent side="right" className="w-[min(20rem,85vw)] gap-0 p-0">
        <div className="border-b p-5">
          <SheetTitle className="font-semibold">
            <Link to="/" onClick={close} className="rounded-sm hover:underline">
              {profile.name}
            </Link>
          </SheetTitle>
          <SheetDescription>{profile.role}</SheetDescription>
        </div>
        <nav aria-label="Mobile" className="flex flex-col p-3">
          {items.map((item) => (
            <SectionLink
              key={item.id}
              id={item.id}
              label={item.label}
              active={active === item.id}
              onNavigate={close}
              className="px-3 py-3 text-base"
            />
          ))}
        </nav>
        <div className="mt-auto flex flex-wrap gap-2 border-t p-5">
          <ExternalButtonLink
            newTab={false}
            variant="secondary"
            className="h-10 w-full"
            href={profile.cvUrl}
            download={profile.cvFileName}
          >
            <Download /> Download CV
          </ExternalButtonLink>
          <ExternalButtonLink variant="outline" className="h-10 flex-1" href={profile.github}>
            <GitHubIcon className="size-4" /> GitHub
          </ExternalButtonLink>
          <ExternalButtonLink
            newTab={false}
            className="h-10 flex-1"
            href={`mailto:${profile.email}`}
          >
            <Mail /> Email
          </ExternalButtonLink>
        </div>
      </SheetContent>
    </Sheet>
  )
}
