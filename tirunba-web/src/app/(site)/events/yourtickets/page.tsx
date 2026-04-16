import { DetailBackNav } from "@/design-system/top-navigation";
import { EVENTS } from "@/lib/mock-data";
import { formatEventDisplayDate } from "@/lib/event-display";

const MY_TICKETS = [
  { event: EVENTS[0], status: "Confirmed", statusColor: "bg-[#eef7ec] text-[#50ac40]" },
  { event: EVENTS[2], status: "Upcoming", statusColor: "bg-[#ecf7f9] text-[#3fa8be]" },
  { event: EVENTS[3], status: "Checked In", statusColor: "bg-[#fcf8e6] text-[#dfb400]" },
].filter((row) => Boolean(row.event));

export default function YourTicketsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <DetailBackNav href="/events" label="Events" />

      <div className="mt-6">
        <h1 className="mb-4 text-[20px] font-semibold text-[#012730]">Your Tickets</h1>
        <div className="flex flex-col gap-4">
          {MY_TICKETS.map(({ event, status, statusColor }) => (
            <div key={event.id} className="bg-white border border-[#e7e7e7] rounded-[16px] p-5 flex gap-4 items-start">
              <div className={`${event.imageColor} size-12 rounded-[10px] shrink-0`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[15px] font-semibold text-[#012730]">{event.title}</h2>
                  <span className={`text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusColor}`}>
                    {status}
                  </span>
                </div>
                <p className="text-[13px] text-[#5b7575]">{event.organizer} · {event.location}</p>
                <p className="text-[12px] text-[#5b7575] mt-1">
                  {formatEventDisplayDate(event.date)} · {event.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
