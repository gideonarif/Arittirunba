"use client";

/**
 * DatePicker component — Arif Design System
 * Mirrors Figma node-id=257-1977
 *
 * Modes:
 *   "default"  — Year dropdown + month strip + day grid
 *   "birthday" — Generation tabs (Gen α–ε) + month strip + day grid
 *
 * Views:
 *   "input"    — Three labelled inputs (Year / Month / Date) + calendar icon
 *   "calendar" — Full calendar panel
 *
 * Key tokens:
 *   Active bg        #3fa8be  (Secondary/Primary Blue)
 *   Footer bg        #e7f5ff  (Secondary/Bg)
 *   Footer text      #3fa8be  Poppins SemiBold 20px / lh-24
 *   Day border       #e7e7e7  (Neutral/Stroke — now unified)
 *   Cancel/Save btn  #e7e7e7  border, #012730 text
 *   Container        w-383px  p-17px  rounded-8px  border #e7e7e7
 */

import { useEffect, useRef, useState } from "react";
import Input from "./Input";

/* ── Assets ─────────────────────────────────────────────────────────── */
const imgArrowDownDark  = "http://localhost:3845/assets/046c5f1fbde79cf8423e55dc1ea75c4f0f48c880.svg";
const imgArrowDownLight = "http://localhost:3845/assets/8625091a1d9e90fb82aded8b5bf91f102b967151.svg";
const imgCalendar       = "http://localhost:3845/assets/e72deb49302343a538be0a1c68df5c480506af4a.svg";

/* ── Constants ──────────────────────────────────────────────────────── */
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const WEEK_DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

interface Generation { label: string; range: string; startYear: number; endYear: number }
const GENERATIONS: Generation[] = [
  { label: "Baby Boomers", range: "1946 – 1964", startYear: 1946, endYear: 1964 },
  { label: "Gen X",        range: "1965 – 1980", startYear: 1965, endYear: 1980 },
  { label: "Gen Y",        range: "1981 – 1996", startYear: 1981, endYear: 1996 },
  { label: "Gen Z",        range: "1997 – 2012", startYear: 1997, endYear: 2012 },
  { label: "Gen α",        range: "2013 – 2025", startYear: 2013, endYear: 2025 },
  { label: "Gen β",        range: "2026 – 2038", startYear: 2026, endYear: 2038 },
  { label: "Gen γ",        range: "2039 – 2050", startYear: 2039, endYear: 2050 },
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay(); // 0=Sun
}

/* ── Types ───────────────────────────────────────────────────────────── */
export interface DateValue { year: number; month: number; day: number }

export interface DatePickerProps {
  mode?: "default" | "birthday";
  value?: DateValue;
  defaultValue?: DateValue;
  onChange?: (val: DateValue) => void;
  onCancel?: () => void;
  onSave?: (val: DateValue) => void;
  /** Start in which view */
  initialView?: "input" | "calendar";
  className?: string;
}

/* ── Component ───────────────────────────────────────────────────────── */
export default function DatePicker({
  mode = "default",
  value,
  defaultValue,
  onChange,
  onCancel,
  onSave,
  initialView = "input",
  className = "",
}: DatePickerProps) {
  const today = new Date();
  const initial: DateValue = defaultValue ?? value ?? {
    year: today.getFullYear(), month: today.getMonth(), day: today.getDate(),
  };

  const [view, setView]         = useState<"input" | "calendar">(initialView);
  const [committed, setCommitted] = useState<DateValue>(initial);    // saved value
  const [temp, setTemp]         = useState<DateValue>(initial);      // in-progress in calendar
  const [genIdx, setGenIdx]     = useState(() => {
    const y = initial.year;
    return GENERATIONS.findIndex(g => y >= g.startYear && y <= g.endYear) ?? 4;
  });

  const monthRef = useRef<HTMLDivElement>(null);

  const displayed = view === "input" ? committed : temp;

  /* Scroll active month into view */
  useEffect(() => {
    if (view === "calendar" && monthRef.current) {
      const active = monthRef.current.querySelector("[data-active='true']") as HTMLElement | null;
      active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }, [view, temp.month]);

  /* Year changes from input */
  function handleYearInput(raw: string) {
    const yr = parseInt(raw, 10);
    if (!isNaN(yr)) {
      const newTemp = { ...temp, year: yr };
      setTemp(newTemp);
      // update gen idx if birthday mode
      if (mode === "birthday") {
        const gi = GENERATIONS.findIndex(g => yr >= g.startYear && yr <= g.endYear);
        if (gi >= 0) setGenIdx(gi);
      }
    }
  }

  function handleGenSelect(idx: number) {
    setGenIdx(idx);
    const g = GENERATIONS[idx];
    setTemp(t => ({ ...t, year: g.startYear }));
  }

  function handleMonthSelect(m: number) {
    setTemp(t => {
      const maxDay = getDaysInMonth(t.year, m);
      return { ...t, month: m, day: Math.min(t.day, maxDay) };
    });
  }

  function handleDaySelect(d: number) {
    setTemp(t => ({ ...t, day: d }));
  }

  function handleSave() {
    setCommitted(temp);
    onChange?.(temp);
    onSave?.(temp);
    setView("input");
  }

  function handleCancel() {
    setTemp(committed);
    onCancel?.();
    setView("input");
  }

  function openCalendar() {
    setTemp(committed);
    setView("calendar");
  }

  /* ── Day grid helpers ────────────────────────────────────────────── */
  const daysInMonth  = getDaysInMonth(displayed.year, displayed.month);
  const firstDayOfWk = getFirstDayOfWeek(displayed.year, displayed.month);
  // Build flat cells array: null = empty leading cells
  const cells: (number | null)[] = [
    ...Array(firstDayOfWk).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  /* ── Formatted date string ───────────────────────────────────────── */
  const formattedDate = `${displayed.year}, ${MONTH_NAMES[displayed.month]} ${displayed.day}`;

  /* ── Shared pill class ───────────────────────────────────────────── */
  const pillBase = "flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0 cursor-pointer transition-colors text-[12px] font-normal whitespace-nowrap select-none";
  const pillActive   = "bg-[#3fa8be] text-white";
  const pillInactive = "bg-white border border-[#e7e7e7] text-[#012730] hover:border-[#3fa8be]";

  /* ─────────────────────────── INPUT VIEW ───────────────────────── */
  if (view === "input") {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <Input
          label="Year"
          defaultValue={String(committed.year)}
          wrapperClassName="flex-1 min-w-0"
        />
        <Input
          label="Month"
          value={MONTHS[committed.month]}
          readOnly
          wrapperClassName="flex-1 min-w-0"
        />
        <Input
          label="Date"
          value={String(committed.day)}
          readOnly
          wrapperClassName="flex-1 min-w-0"
        />
        {/* Calendar icon trigger */}
        <button
          type="button"
          onClick={openCalendar}
          className="relative shrink-0 size-[48px] hover:opacity-80 transition-opacity"
          aria-label="Open date picker"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgCalendar} alt="" className="absolute block max-w-none size-full" />
        </button>
      </div>
    );
  }

  /* ─────────────────────────── CALENDAR VIEW ────────────────────── */
  return (
    <div
      className={`bg-white border border-[#e7e7e7] rounded-[8px] p-[17px] flex flex-col gap-[24px] w-[383px] isolate overflow-hidden ${className}`}
    >

      {/* ── Section 1: Year / Generation selector ─────────────────── */}
      {mode === "birthday" ? (
        /* Generation tabs — horizontally scrollable */
        <div className="flex gap-[13px] items-start overflow-x-auto pb-1 shrink-0">
          {GENERATIONS.map((gen, i) => (
            <button
              key={gen.label}
              type="button"
              onClick={() => handleGenSelect(i)}
              className={`${pillBase} flex-col items-start ${genIdx === i ? pillActive : pillInactive}`}
            >
              <span className="font-semibold text-[12px] leading-none">{gen.label}</span>
              <span className={`text-[10px] leading-none ${genIdx === i ? "text-white" : "text-[#5b7575]"}`}>
                {genIdx === i ? String(temp.year) : gen.range}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={genIdx === i ? imgArrowDownLight : imgArrowDownDark}
                alt=""
                className="size-[16px] mt-0.5"
              />
            </button>
          ))}
        </div>
      ) : (
        /* Default mode: Year input dropdown-style */
        <div className="relative flex flex-col gap-[8px] isolate shrink-0">
          <div className="absolute left-[20px] top-[-8px] z-[2] bg-white flex items-center px-[4px] h-[16px]">
            <span className="text-[10px] font-normal text-[#5b7575] whitespace-nowrap leading-none">
              Year
            </span>
          </div>
          <div className="flex items-center h-[48px] border border-[#e7e7e7] rounded-[8px] px-[20px] py-[10px] gap-[10px] bg-white z-[1]">
            <input
              type="number"
              value={temp.year}
              onChange={e => handleYearInput(e.target.value)}
              className="flex-1 min-w-0 text-[14px] font-medium text-[#012730] bg-transparent outline-none"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgArrowDownDark} alt="" className="size-[24px] shrink-0" />
          </div>
        </div>
      )}

      {/* ── Section 2: Month strip ────────────────────────────────── */}
      <div ref={monthRef} className="flex gap-[8px] overflow-x-auto pb-1 shrink-0">
        {MONTHS.map((m, i) => (
          <button
            key={m}
            type="button"
            data-active={temp.month === i}
            onClick={() => handleMonthSelect(i)}
            className={`${pillBase} ${temp.month === i ? pillActive : pillInactive}`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* ── Section 3: Day grid ───────────────────────────────────── */}
      <div className="shrink-0">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-x-[8px] mb-2">
          {WEEK_DAYS.map(d => (
            <div key={d} className="h-[20px] flex items-center justify-center">
              <span className="text-[10px] font-medium text-[#5b7575]">{d}</span>
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-[8px]">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`e-${idx}`} className="h-[30px]" />;
            }
            const isSelected = day === temp.day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => handleDaySelect(day)}
                className={`h-[30px] min-w-[30px] flex items-center justify-center rounded-[8px] px-[4px]
                  text-[14px] font-normal leading-[18px] transition-colors cursor-pointer
                  ${isSelected
                    ? "bg-[#3fa8be] text-white"
                    : "border border-[#e7e7e7] text-[#012730] hover:border-[#3fa8be] hover:text-[#3fa8be]"
                  }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Section 4: Selected date preview ─────────────────────── */}
      <div className="bg-[#e7f5ff] rounded-[8px] px-[16px] py-[8px] flex items-center justify-center shrink-0">
        <span className="text-[20px] font-semibold leading-[24px] text-[#3fa8be] whitespace-nowrap">
          {formattedDate}
        </span>
      </div>

      {/* ── Section 5: Cancel / Save ──────────────────────────────── */}
      <div className="flex gap-[16px] shrink-0">
        <button
          type="button"
          onClick={handleCancel}
          className="flex-1 h-[48px] flex items-center justify-center border border-[#e7e7e7] rounded-[8px] text-[16px] font-normal text-[#012730] hover:border-[#50ac40] transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="flex-1 h-[48px] flex items-center justify-center border border-[#e7e7e7] rounded-[8px] text-[16px] font-normal text-[#012730] hover:bg-[#3fa8be] hover:text-white hover:border-[#3fa8be] transition-colors cursor-pointer"
        >
          Save
        </button>
      </div>
    </div>
  );
}
