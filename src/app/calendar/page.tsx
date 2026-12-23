import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Calendar | Austin AI Alignment",
  description: "Upcoming Austin AI Alignment general meetings, fellowship sessions and events.",
};

const CALENDAR_SRC =
  "https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FChicago&showPrint=0&title=A%5E3%20Events&src=YXVzdGluYWlhbGlnbm1lbnRAZ21haWwuY29t&src=ODRhOTcxNTQ2NmQzNDEyYzliZGRhNzhlZjA2N2NkNWVmZDJiOWM3NzQyYzM5ZDIyM2JiMzIzZWViNjE1NGY5M0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ODFhNWM5NWIzZWI5MzcyOGUwYjVjNmVmNmEzNTZkZGM1ZGNlMTU4YmFkNGM0YWM3YTc2ODcxMDQ4MjkzMWYwZEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZjFiMmU3ZTg0YjZkODA1MWUwMmNmYTMxYjQ4ODA0OTY0M2QzNjg0MjE3NmY3MzBiZDhiYmI2OTI2NWU0NWVmNEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%23ef6c00&color=%23d50000&color=%23039be5&color=%23f6bf26&color=%23a79b8e";

export default function CalendarPage() {
  return (
    <div className="flex flex-1 flex-col">
      <NavBar />
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-6 py-14 sm:px-14">
        <h1 className="font-newsreader mb-5 text-[38px] leading-[1.15] font-medium text-ink">
          Calendar
        </h1>
        <p className="font-newsreader mb-12 max-w-[640px] text-[17px] leading-[1.7] text-body">
          Stay up to date with our upcoming events. We host general meetings, socials, interesting
          speakers, and all kinds of other events!
        </p>
        <iframe
          src={`${CALENDAR_SRC}&mode=AGENDA`}
          title="Austin AI Alignment Calendar"
          className="block h-[800px] w-full border border-[#777] sm:hidden"
          loading="lazy"
        />
        <iframe
          src={CALENDAR_SRC}
          title="Austin AI Alignment Calendar"
          className="hidden h-[800px] w-full border border-[#777] sm:block"
          loading="lazy"
        />
      </main>
      <Footer />
    </div>
  );
}
