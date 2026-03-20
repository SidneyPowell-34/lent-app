"use client";

import { JournalEditor } from "@/components/journal/journal-editor";
import { JournalEntryList } from "@/components/journal/journal-entry-list";
import { JournalExport } from "@/components/journal/journal-export";
import { Separator } from "@/components/ui/separator";
import { NotebookPen } from "lucide-react";

export default function JournalPage() {
  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 font-script text-lg text-primary/70">Lent 2026</p>
          <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            My Journal
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Private reflections — stored only on this device
          </p>
        </div>
        <JournalExport />
      </div>

      {/* Today's prompt + editor */}
      <JournalEditor />

      <Separator className="opacity-20" />

      {/* Past entries */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <NotebookPen className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-serif text-lg font-semibold text-foreground">Past Entries</h2>
        </div>
        <JournalEntryList />
      </div>
    </div>
  );
}
