"use client";
import Link from "next/link";
import { EVENTS } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { useState } from "react";
import { DetailBackNav } from "@/design-system/top-navigation";
import { EventCoverImage } from "@/design-system/patterns";

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const event = EVENTS.find(e => e.id === params.id);
  const [tickets, setTickets] = useState(1);
  const [purchased, setPurchased] = useState(false);
  if (!event) notFound();
  const pct = Math.round((event.registered / event.capacity) * 100);

  if (purchased) {
    return (
      <div className="bg-[#f9f9f9]/50 min-h-screen">
        <DetailBackNav href="/events" label="Events" />
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <div className="size-20 bg-[#eef7ec] rounded-full flex items-center justify-center mx-auto mb-6 text-[40px]">🎟️</div>
          <h1 className="text-[28px] font-bold text-[#012730] mb-3">Ticket Confirmed!</h1>
          <p className="text-[16px] text-[#5b7575] mb-2">You&apos;re going to <strong>{event.title}</strong>!</p>
          <p className="text-[15px] text-[#5b7575] mb-8">{tickets} ticket(s) · Total: <strong>ETB {(event.price * tickets).toLocaleString()}</strong></p>
          <div className="bg-white border border-[#e7e7e7] rounded-[16px] p-6 mb-8 text-left">
            <p className="text-[14px] font-semibold text-[#012730] mb-1">{event.date} · {event.time}</p>
            <p className="text-[14px] text-[#5b7575]">{event.location}</p>
          </div>
          <div className="flex gap-4 justify-center">
            <Link href="/events" className="h-12 px-8 bg-[#50ac40] text-white font-semibold rounded-[10px] flex items-center hover:bg-[#408a32] transition-colors">Browse Events</Link>
            <Link href="/profile" className="h-12 px-8 border border-[#e7e7e7] text-[#012730] font-semibold rounded-[10px] flex items-center hover:border-[#50ac40] transition-colors">My Tickets</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9]/50 min-h-screen">
      <DetailBackNav href="/events" label="Events" />
      <div className="max-w-7xl mx-auto px-6 py-10">
      <div
        className={`relative mb-8 h-72 w-full overflow-hidden rounded-[24px] sm:h-80 ${event.imageColor}`}
      >
        <EventCoverImage
          event={event}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
          aria-hidden
        />
        <div className="absolute inset-0 flex items-end p-6 sm:p-8">
          <span className="text-[13px] font-semibold rounded-full bg-white/95 px-3 py-1.5 text-[#012730] shadow-md backdrop-blur-sm">
            {event.category}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white border border-[#e7e7e7] rounded-[20px] p-8">
            <h1 className="text-[30px] font-bold text-[#012730] mb-4">{event.title}</h1>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[["📅 Date", event.date], ["⏰ Time", event.time], ["📍 Venue", event.location], ["👥 Organizer", event.organizer]].map(([k, v]) => (
                <div key={k}><p className="text-[12px] text-[#5b7575] mb-0.5">{k}</p><p className="text-[15px] font-semibold text-[#012730]">{v}</p></div>
              ))}
            </div>
            <p className="text-[15px] text-[#5b7575] leading-[26px]">{event.description}</p>
          </div>

          <div className="bg-white border border-[#e7e7e7] rounded-[20px] p-8">
            <h2 className="text-[20px] font-semibold text-[#012730] mb-4">Event Capacity</h2>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] text-[#5b7575]">{event.registered.toLocaleString()} / {event.capacity.toLocaleString()} registered</span>
              <span className="text-[14px] font-semibold text-[#3fa8be]">{pct}% filled</span>
            </div>
            <div className="w-full h-3 bg-[#e7e7e7] rounded-full">
              <div className="h-full bg-[#3fa8be] rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#e7e7e7] rounded-[20px] p-6 h-fit flex flex-col gap-5">
          <div>
            <p className="text-[13px] text-[#5b7575] mb-1">Ticket Price</p>
            <p className="text-[32px] font-bold text-[#012730]">{event.price === 0 ? "Free" : `ETB ${event.price.toLocaleString()}`}</p>
          </div>
          {event.price > 0 && (
            <div>
              <p className="text-[13px] text-[#5b7575] mb-2">Number of Tickets</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setTickets(t => Math.max(1, t - 1))} className="size-10 border border-[#e7e7e7] rounded-full text-[20px] hover:border-[#50ac40] transition-colors flex items-center justify-center">−</button>
                <span className="text-[18px] font-semibold text-[#012730] w-8 text-center">{tickets}</span>
                <button onClick={() => setTickets(t => t + 1)} className="size-10 border border-[#e7e7e7] rounded-full text-[20px] hover:border-[#50ac40] transition-colors flex items-center justify-center">+</button>
              </div>
              <p className="text-[14px] font-semibold text-[#50ac40] mt-2">Total: ETB {(event.price * tickets).toLocaleString()}</p>
            </div>
          )}
          <button onClick={() => setPurchased(true)} className="w-full h-12 bg-[#50ac40] hover:bg-[#408a32] text-white font-semibold text-[16px] rounded-[10px] transition-colors">
            {event.price === 0 ? "Register Free" : "Purchase Ticket"}
          </button>
          <button className="w-full h-12 border border-[#e7e7e7] hover:border-[#50ac40] text-[#012730] font-semibold text-[15px] rounded-[10px] transition-colors">
            Save Event
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
