"use client";

import SavedSection from "./_components/SavedSection";
import {
  SAVED_CART_ITEMS,
  SAVED_JOB_APPLICATIONS,
  SAVED_LIBRARY_ITEMS,
  SAVED_TICKET_ITEMS,
  SavedEventTicketCard,
  SavedJobApplicationCard,
  SavedPublicationCard,
  SavedStoreItemCard,
} from "./_components/profile-saved-data";

const imgAvatar = "http://localhost:3845/assets/4166cb36d8103e0c7b1400cac978ebe6bf52eae0.png";

export default function ProfilePage() {
  const applicationsCount = SAVED_JOB_APPLICATIONS.length;
  const ticketsCount = SAVED_TICKET_ITEMS.length;
  const cartCount = SAVED_CART_ITEMS.length;
  const libraryCount = SAVED_LIBRARY_ITEMS.length;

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
            <h1 className="text-[26px] font-bold text-[#012730]">Rediet CT</h1>
            <p className="text-[15px] text-[#5b7575]">rediet@tirunba.com · Addis Ababa, Ethiopia</p>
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

      <div className="mb-8 rounded-[16px] border border-[#e7e7e7] bg-[#f9f9f9] px-5 py-4">
        <p className="text-[14px] text-[#5b7575]">
          Saved overview: quick access to your latest applications, tickets, publications, and store items.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SavedSection
          title="Saved Events"
          items={SAVED_TICKET_ITEMS.slice(0, 4)}
          seeAllLabel="Your tickets"
          seeAllHref="/events/yourtickets"
          renderItem={(item) => <SavedEventTicketCard event={item} />}
          emptyMessage="You have no saved events yet."
        />

        <SavedSection
          title="Saved Jobs"
          items={SAVED_JOB_APPLICATIONS.slice(0, 4)}
          seeAllLabel="Your applications"
          seeAllHref="/profile/saved/jobs"
          renderItem={(item) => <SavedJobApplicationCard item={item} />}
          emptyMessage="You have no saved job applications yet."
        />

        <SavedSection
          title="Saved Publications"
          items={SAVED_LIBRARY_ITEMS.slice(0, 4)}
          seeAllLabel="Open library"
          seeAllHref="/library"
          renderItem={(item) => <SavedPublicationCard item={item} />}
          emptyMessage="You have no saved publications yet."
        />

        <SavedSection
          title="Saved Store Items"
          items={SAVED_CART_ITEMS.slice(0, 4)}
          seeAllLabel="Your cart"
          seeAllHref="/shop/yourcart"
          renderItem={(item) => <SavedStoreItemCard item={item} />}
          emptyMessage="You have no saved store items yet."
        />
      </div>
    </div>
  );
}
