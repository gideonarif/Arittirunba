import { NOTIFICATIONS } from "@/lib/mock-data";

const ICONS: Record<string, string> = { job:"💼", event:"🎟️", news:"📰", order:"📦", system:"⚙️" };
const COLORS: Record<string, string> = { job:"bg-[#e7f5ff] text-[#3fa8be]", event:"bg-[#eef7ec] text-[#50ac40]", news:"bg-[#ecf7f9] text-[#3fa8be]", order:"bg-[#fcf8e6] text-[#dfb400]", system:"bg-[#f9f9f9] text-[#5b7575]" };
const unread = NOTIFICATIONS.filter(n => !n.read).length;

export default function NotificationsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-bold text-[#012730]">Notifications</h1>
          {unread > 0 && <p className="text-[15px] text-[#5b7575] mt-1">{unread} unread notifications</p>}
        </div>
        <button className="text-[14px] font-semibold text-[#3fa8be] hover:underline">Mark all as read</button>
      </div>

      <div className="flex flex-col gap-3">
        {NOTIFICATIONS.map(n => (
          <div key={n.id} className={`bg-white border rounded-[16px] p-5 flex gap-4 items-start transition-all ${n.read ? "border-[#e7e7e7]" : "border-[#3fa8be]/30 shadow-[0_2px_12px_rgba(63,168,190,0.1)]"}`}>
            <div className={`${COLORS[n.type]} size-12 rounded-full flex items-center justify-center text-[20px] shrink-0`}>
              {ICONS[n.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-[15px] font-semibold ${n.read ? "text-[#5b7575]" : "text-[#012730]"}`}>{n.title}</p>
                {!n.read && <span className="size-2 bg-[#3fa8be] rounded-full mt-1.5 shrink-0" />}
              </div>
              <p className="text-[14px] text-[#5b7575] mt-0.5 leading-[22px]">{n.message}</p>
              <p className="text-[12px] text-[#acaead] mt-2">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
