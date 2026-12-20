import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Calendar | Austin AI Alignment",
  description:
    "Upcoming Austin AI Alignment general meetings, fellowship sessions and events.",
};

export default function CalendarPage() {
  return (
    <div className="flex flex-1 flex-col">
      <NavBar />
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-6 py-14 sm:px-14">
        <h1 className="font-newsreader mb-5 text-[38px] leading-[1.15] font-medium text-ink">
          Calendar
        </h1>
        <p className="font-newsreader mb-12 max-w-[640px] text-[17px] leading-[1.7] text-body">
          Stay up to date with our upcoming events. We host general meetings,
          socials, interesting speakers, and all kinds of other events!
        </p>
        {/* TODO: Google Calendar embed goes here */}
      </main>
      <Footer />
    </div>
  );
}
