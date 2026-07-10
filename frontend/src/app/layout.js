import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/organisms/Navbar";
import Footer from "@/components/organisms/Footer";
import { AuthProvider } from "@/context/AuthContext";
import TrafficTracker from "@/components/molecules/TrafficTracker";

export const metadata = {
  title: "Agathiya Foundation | Replicating Give.do Online Donation Platform",
  description: "Donate fodder, medical aid, and shelter to stray and abandoned cows. Clean replication of Give.do UX with Razorpay integration.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Suspense fallback={null}>
            <TrafficTracker />
          </Suspense>
          <div className="app-container">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
