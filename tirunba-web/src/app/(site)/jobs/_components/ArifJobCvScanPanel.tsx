"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { mockParseResumeFile } from "@/lib/arifjob-cv-mock-parse";
import { saveArifjobCvProfile, type ArifjobCvProfile } from "@/lib/arifjob-cv-storage";
import Button from "@/design-system/buttons";

export type ArifJobCvScanPanelHandle = { openFilePicker: () => void };

type Props = {
  onParsed: (data: Omit<ArifjobCvProfile, "updatedAt">) => void;
  disabled?: boolean;
  onBusyChange?: (busy: boolean) => void;
};

const ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const MAX_BYTES = 5 * 1024 * 1024;

function PlusDocIcon({ className = "size-4 text-white" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

const ArifJobCvScanPanel = forwardRef<ArifJobCvScanPanelHandle, Props>(function ArifJobCvScanPanel(
  { onParsed, disabled, onBusyChange },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastOk, setLastOk] = useState<string | null>(null);

  useEffect(() => {
    onBusyChange?.(scanning);
  }, [scanning, onBusyChange]);

  const runFile = useCallback(
    async (file: File) => {
      setError(null);
      setLastOk(null);
      if (file.size > MAX_BYTES) {
        setError("File is too large. Maximum size is 5 MB.");
        return;
      }
      const okExt = /\.(pdf|doc|docx)$/i.test(file.name);
      if (!okExt) {
        setError("Please upload a PDF, DOC, or DOCX file.");
        return;
      }
      setScanning(true);
      try {
        const parsed = await mockParseResumeFile(file);
        saveArifjobCvProfile(parsed);
        onParsed(parsed);
        setLastOk(file.name);
      } catch {
        setError("Could not read that file. Try another format or file.");
      } finally {
        setScanning(false);
        if (inputRef.current) inputRef.current.value = "";
      }
    },
    [onParsed],
  );

  useImperativeHandle(ref, () => ({
    openFilePicker: () => inputRef.current?.click(),
  }));

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) void runFile(f);
  };

  return (
    <div className="rounded-2xl border border-[#e7e7e7] bg-white p-5 shadow-sm sm:p-6">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        onChange={onInputChange}
        disabled={disabled || scanning}
      />
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-lg bg-[#eef7ec] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#408a32]">
          ArifJob
        </span>
        <span className="text-[13px] font-semibold text-[#012730]">Smart apply</span>
      </div>
      <p className="mb-4 text-[14px] leading-relaxed text-[#5b7575]">
        Upload your CV and we&apos;ll fill the form for you. Your CV details are saved on this device for faster applications next time.
      </p>
      <Button
        type="button"
        variant="primary"
        disabled={disabled || scanning}
        className="w-full"
        icon={
          scanning ? (
            <span
              className="size-4 shrink-0 animate-spin rounded-full border-2 border-white border-t-transparent"
              aria-hidden
            />
          ) : (
            <PlusDocIcon />
          )
        }
        onClick={() => inputRef.current?.click()}
      >
        {scanning ? "Scanning your CV…" : "Scan from my resume / CV"}
      </Button>
      {error ? <p className="mt-3 text-[13px] text-[#d00416]">{error}</p> : null}
      {lastOk && !scanning ? (
        <p className="mt-3 text-[13px] text-[#408a32]">
          Filled from <span className="font-semibold">{lastOk}</span> — review below and submit when ready.
        </p>
      ) : null}
    </div>
  );
});

export default ArifJobCvScanPanel;
