"use client";

import { Info, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface DashboardFooterProps {
  onRequestReset: () => void;
}

export function DashboardFooter({ onRequestReset }: DashboardFooterProps) {
  return (
    <footer className="mt-10 border-t border-[var(--border-warm)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-2.5 sm:items-center">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-caramel)]">
            <Info className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            <strong className="font-semibold text-[var(--text-primary)]">
              Mode Simulasi Frontend
            </strong>{" "}
            — Data contoh untuk keperluan demonstrasi konsep.
          </p>
        </div>

        <Button
          variant="outline"
          size="default"
          onClick={onRequestReset}
          className="w-full shrink-0 border-[#E5C5C5] text-[var(--status-kritis-text)] hover:bg-[var(--status-kritis-bg)] sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset Data Demo</span>
        </Button>
      </div>
    </footer>
  );
}
