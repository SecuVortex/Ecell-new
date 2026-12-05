"use client";

import { useMemo, useRef, useState } from "react";
import { Linkedin, X } from "lucide-react";
import teamData from "@/data/team-councils.json";

type Member = {
  name: string;
  role: string;
  photo: string;
  linkedin?: string;
};

const { councils } = teamData as { councils: Record<string, Member[]> };

const tabs = Object.entries(councils)
  .sort(([v1], [v2]) => parseFloat(v2) - parseFloat(v1))
  .map(([version, members]) => ({
    key: version,
    label: `Council ${version}`,
    data: members,
  }));

const ROLE_FILTERS = [
  { key: "all", label: "All roles" },
  { key: "leadership", label: "Leadership" },
  { key: "tech", label: "Tech & Design" },
  { key: "growth", label: "Events & PR" },
] as const;

type RoleFilter = (typeof ROLE_FILTERS)[number]["key"];

function matchesRoleFilter(role: string, filter: RoleFilter): boolean {
  if (filter === "all") return true;
  const r = role.toLowerCase();
  if (filter === "leadership") {
    return /president|head|lead|director|secretary|treasurer|mentor|coordinator/.test(r);
  }
  if (filter === "tech") {
    return /tech|web|design|creative|video|media|content/.test(r);
  }
  return /event|pr|corporate|sponsor|relation|marketing|outreach|operation/.test(r);
}

export default function Team({
  compact = false,
  showHeading = true,
}: {
  compact?: boolean;
  showHeading?: boolean;
}) {
  const [active, setActive] = useState(tabs[0]?.key ?? "11.0");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeData = useMemo(
    () => tabs.find((t) => t.key === active) ?? tabs[0],
    [active]
  );

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = activeData.data.filter((m) => {
      if (!matchesRoleFilter(m.role, roleFilter)) return false;
      if (q && !m.name.toLowerCase().includes(q) && !m.role.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    return compact && !q && roleFilter === "all" ? list.slice(0, 8) : list;
  }, [activeData, compact, query, roleFilter]);

  const openMemberModal = (member: Member) => {
    setSelectedMember(member);
    dialogRef.current?.showModal();
  };

  const closeMemberModal = () => {
    dialogRef.current?.close();
    setSelectedMember(null);
  };

  return (
    <section id="team" className="section">
      <div className="container">
        {showHeading && (
          <div className="section-head">
            <h2>Student council</h2>
            <p className="lead text-ink-2">
              Eleven student cohorts who have built and run E-Cell GLA University.
            </p>
          </div>
        )}

        <div
          className="flex overflow-x-auto sm:grid sm:grid-cols-5 gap-2 pb-2 sm:pb-0 mb-6"
          role="tablist"
          aria-label="Council cohorts"
        >
          {tabs.map((t) => {
            const isSelected = active === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(t.key)}
                className={`min-h-[44px] px-4 border-2 border-ink text-sm font-medium shrink-0 cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-ink text-plate-ink"
                    : "bg-plate text-ink hover:bg-accent-warm"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="chip-rail" role="tablist" aria-label="Filter by role">
            {ROLE_FILTERS.map((rf) => {
              const selected = roleFilter === rf.key;
              return (
                <button
                  key={rf.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setRoleFilter(rf.key)}
                  className={`min-h-[44px] px-3 border-2 border-ink text-xs font-medium shrink-0 cursor-pointer transition-colors ${
                    selected
                      ? "bg-accent text-accent-ink"
                      : "bg-paper text-ink hover:bg-accent-warm"
                  }`}
                >
                  {rf.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <p className="text-sm font-medium text-ink-2 whitespace-nowrap">
              {filteredMembers.length} of {activeData.data.length} in {activeData.label}
            </p>
            <div className="w-full sm:w-64">
              <label htmlFor="team-search" className="visually-hidden">
                Search cohort members
              </label>
              <input
                id="team-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or role"
                className="field"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredMembers.map((m, idx) => (
            <article
              key={`${activeData.key}-${m.name}-${idx}`}
              className="bg-plate border-2 border-ink p-4 flex flex-col gap-3"
            >
              <figure
                className="photo-frame aspect-square w-full overflow-hidden"
                data-slot={`member-${activeData.key}-${idx}`}
                data-alt={m.name}
              >
                <img
                  src={m.photo}
                  alt={m.name}
                  width={360}
                  height={360}
                  className="object-cover object-top"
                  loading={idx > 3 ? "lazy" : undefined}
                />
              </figure>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="uppercase text-lg text-ink truncate">
                    {m.name}
                  </h3>
                  <p className="text-sm text-ink-2 mt-0.5">{m.role}</p>
                </div>
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} LinkedIn`}
                    className="inline-flex items-center justify-center w-11 h-11 border border-ink text-ink hover:bg-accent shrink-0"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => openMemberModal(m)}
                className="min-h-[44px] w-full px-3 border-2 border-ink bg-paper text-ink hover:bg-accent-warm text-xs font-medium cursor-pointer transition-colors mt-auto"
              >
                Quick view
              </button>
            </article>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div className="plate bg-plate text-center py-8 text-ink-2 mt-4">
            No members match your filter in {activeData.label}.{" "}
            <button
              type="button"
              onClick={() => {
                setRoleFilter("all");
                setQuery("");
              }}
              className="underline text-ink font-medium cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {compact && activeData.data.length > 8 && (
          <div className="mt-8">
            <a href="/team" className="btn btn--secondary">
              View all {activeData.data.length} members in {activeData.label}
            </a>
          </div>
        )}

        <dialog
          ref={dialogRef}
          onClick={(e) => {
            if (e.target === dialogRef.current) closeMemberModal();
          }}
          className="m-auto p-0 max-w-md w-[92vw] bg-plate border-[3px] border-ink text-ink backdrop:bg-ink/80"
        >
          {selectedMember && (
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="uppercase text-2xl text-ink">{selectedMember.name}</h3>
                  <p className="text-sm text-accent-deep font-medium mt-1">
                    {activeData.label} · {selectedMember.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeMemberModal}
                  className="inline-flex items-center justify-center w-11 h-11 border-2 border-ink bg-paper-2 text-ink hover:bg-accent cursor-pointer shrink-0"
                  aria-label="Close member profile"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <figure className="photo-frame aspect-square w-full overflow-hidden" data-slot="member-modal">
                <img
                  src={selectedMember.photo}
                  alt={selectedMember.name}
                  width={480}
                  height={480}
                  className="object-cover object-top"
                />
              </figure>
              {selectedMember.linkedin && (
                <a
                  href={selectedMember.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary w-full"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  Connect on LinkedIn
                </a>
              )}
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
