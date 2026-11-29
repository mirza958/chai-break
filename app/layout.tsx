import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import { FocusProvider } from "@/components/FocusProvider";
import Navbar from "@/components/Navbar";
import Toast from "@/components/Toast";

export const metadata: Metadata = {
  title: {
    default: "Chai Break — cozy Pomodoro timer & to-do",
    template: "%s · Chai Break", // each page's title is put in place of %s
  },
  description: "Focus 25 minutes, take a chai break, repeat. A cozy Pomodoro timer with focus rooms, tasks and session history.",
  icons: { icon: "/logo.svg" },
};

// The root layout wraps every page: shared navbar, footer and the state provider.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <FocusProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">{children}</main>
          <Footer />
          <Toast />
        </FocusProvider>
      </body>
    </html>
  );
}
