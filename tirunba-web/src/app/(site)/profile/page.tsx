"use client";

import { useMemo, useState } from "react";
import { EVENTS, JOBS, PRODUCTS } from "@/lib/mock-data";
import { PUBLICATIONS_MOCK } from "@/lib/publications-data";
import { EventCard } from "@/design-system/patterns";

const imgAvatar = "http://localhost:3845/assets/4166cb36d8103e0c7b1400cac978ebe6bf52eae0.png";

const TABS = ["Overview", "My Applications", "Your Cart", "Library", "Your Tickets"] as const;
type ProfileTab = (typeof TABS)[number];

const APP_STATUS = [
  { job: JOBS[0], status: "Under Review", statusColor: "bg-[#fcf8e6] text-[#dfb400]" },
  { job: JOBS[2], status: "Shortlisted",  statusColor: "bg-[#eef7ec] text-[#50ac40]" },
  { job: JOBS[4], status: "Rejected",     statusColor: "bg-[#fbe6e8] text-[#d00416]" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");

  const cartItems = useMemo(
    () => [
      { product: PRODUCTS[0], qty: 1 },
      { product: PRODUCTS[3], qty: 2 },
      { product: PRODUCTS[8], qty: 1 },
    ].filter((row) => Boolean(row.product)),
    [],
  );

  const libraryItems = useMemo(
    () => PUBLICATIONS_MOCK.slice(0, 5),
    [],
  );

  const ticketItems = useMemo(
    () => EVENTS.slice(0, 3),
    [],
  );

  const applicationsCount = APP_STATUS.length;
  const ticketsCount = ticketItems.length;
  const cartCount = cartItems.length;
  const libraryCount = libraryItems.length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Profile header */}
      <div className="bg-white border border-[#e7e7e7] rounded-[24px] p-8 mb-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <div className="relative">
            <div className="size-20 rounded-full overflow-hidden bg-[#d7e7d9]">
              <img src={imgAvatar} alt="Profile" className="size-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 size-7 bg-[#50ac40] rounded-full flex items-center justify-center text-white text-[14px] border-2 border-white">✏️</button>
          </div>
          <div className="flex-1">
            <h1 className="text-[26px] font-bold text-[#012730]">Gedion Silas</h1>
            <p className="text-[15px] text-[#5b7575]">gedion@tirunba.com · Addis Ababa, Ethiopia</p>
            <div className="flex gap-3 mt-3 flex-wrap">
              {[
                [`${applicationsCount} Applications`, "💼"],
                [`${ticketsCount} Tickets`, "🎟️"],
                [`${cartCount} Cart Items`, "🛒"],
                [`${libraryCount} Library Items`, "📚"],
              ].map(([label, icon]) => (
                <span key={label} className="text-[13px] font-medium text-[#5b7575] bg-[#f9f9f9] px-3 py-1.5 rounded-full">{icon} {label}</span>
              ))}
            </div>
          </div>
          <button className="h-10 px-6 border border-[#e7e7e7] hover:border-[#50ac40] text-[#012730] font-medium text-[14px] rounded-[8px] transition-colors shrink-0">Edit Profile</button>
        </div>

        {/* Completion bar */}
        <div className="mt-6 pt-6 border-t border-[#e7e7e7]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[14px] font-semibold text-[#012730]">Profile Completion</span>
            <span className="text-[14px] font-semibold text-[#50ac40]">85%</span>
          </div>
          <div className="w-full h-2.5 bg-[#e7e7e7] rounded-full"><div className="h-full bg-[#50ac40] rounded-full w-[85%]" /></div>
          <p className="text-[12px] text-[#5b7575] mt-1.5">Add a profile photo to reach 100%</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto mb-8 bg-white border border-[#e7e7e7] rounded-[12px] p-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-[8px] text-[14px] font-medium whitespace-nowrap transition-colors ${
              activeTab === tab ? "bg-[#50ac40] text-white" : "text-[#5b7575] hover:bg-[#f9f9f9]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-[20px] font-semibold text-[#012730] mb-4">My Applications</h2>
            <div className="flex flex-col gap-4">
              {APP_STATUS.slice(0, 2).map(({ job, status, statusColor }) => (
                <div key={job.id} className="bg-white border border-[#e7e7e7] rounded-[16px] p-5 flex gap-4 items-start">
                  <div className={`${job.logoColor} size-12 rounded-[10px] shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] font-semibold text-[#012730]">{job.title}</h3>
                      <span className={`text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusColor}`}>{status}</span>
                    </div>
                    <p className="text-[13px] text-[#5b7575]">{job.company} · {job.location}</p>
                    <p className="text-[12px] text-[#5b7575] mt-1">Applied on {job.postedAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-[#012730] mb-4">My Tickets</h2>
            <div className="flex flex-col gap-4">
              {ticketItems.slice(0, 2).map((event) => (
                <div key={event.id} className="flex flex-col gap-2">
                  <EventCard event={event} size="small" />
                  <span className="inline-flex w-fit text-[11px] font-semibold bg-[#eef7ec] text-[#50ac40] px-2.5 py-1 rounded-full">
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "My Applications" && (
        <div>
          <h2 className="text-[20px] font-semibold text-[#012730] mb-4">My Applications</h2>
          <div className="flex flex-col gap-4">
            {APP_STATUS.map(({ job, status, statusColor }) => (
              <div key={job.id} className="bg-white border border-[#e7e7e7] rounded-[16px] p-5 flex gap-4 items-start">
                <div className={`${job.logoColor} size-12 rounded-[10px] shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#012730]">{job.title}</h3>
                    <span className={`text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusColor}`}>{status}</span>
                  </div>
                  <p className="text-[13px] text-[#5b7575]">{job.company} · {job.location}</p>
                  <p className="text-[12px] text-[#5b7575] mt-1">Applied on {job.postedAt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Your Tickets" && (
        <div>
          <h2 className="text-[20px] font-semibold text-[#012730] mb-4">My Tickets</h2>
          <div className="flex flex-col gap-4">
            {ticketItems.map((event) => (
              <div key={event.id} className="flex flex-col gap-2">
                <EventCard event={event} size="small" />
                <span className="inline-flex w-fit text-[11px] font-semibold bg-[#eef7ec] text-[#50ac40] px-2.5 py-1 rounded-full">
                  Confirmed
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Your Cart" && (
        <div>
          <h2 className="text-[20px] font-semibold text-[#012730] mb-4">Your Cart</h2>
          <div className="flex flex-col gap-4">
            {cartItems.map(({ product, qty }) => (
              <div key={product.id} className="bg-white border border-[#e7e7e7] rounded-[16px] p-5 flex gap-4 items-start">
                <div className={`${product.imageColor} size-12 rounded-[10px] shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#012730]">{product.name}</h3>
                    <span className="text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap bg-[#eef7ec] text-[#50ac40]">
                      Qty {qty}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#5b7575]">{product.seller} · {product.category}</p>
                  <p className="text-[12px] text-[#5b7575] mt-1">Unit price ETB {product.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Library" && (
        <div>
          <h2 className="text-[20px] font-semibold text-[#012730] mb-4">Library</h2>
          <div className="flex flex-col gap-4">
            {libraryItems.map((item) => (
              <div key={item.id} className="bg-white border border-[#e7e7e7] rounded-[16px] p-5 flex gap-4 items-start">
                <div className="size-12 rounded-[10px] shrink-0 bg-[#ecf7f9]" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#012730] line-clamp-2">{item.title}</h3>
                    <span className="text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap bg-[#eef7ec] text-[#50ac40]">
                      Saved
                    </span>
                  </div>
                  <p className="text-[13px] text-[#5b7575]">{item.source}</p>
                  <p className="text-[12px] text-[#5b7575] mt-1">{item.dateDisplay}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
