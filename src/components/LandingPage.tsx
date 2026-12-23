import Link from "next/link";
import {
  Car,
  Wrench,
  Bell,
  FileSpreadsheet,
  MapPin,
  Share2,
  ShieldCheck,
  Lock,
  ExternalLink,
} from "lucide-react";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";

const FEATURES = [
  {
    icon: Wrench,
    title: "Service History Logs",
    description:
      "Record oil changes, parts, brands, workshops, mileage intervals, costs, and receipt photos for every car or motorcycle.",
  },
  {
    icon: Bell,
    title: "Maintenance & Expiry Reminders",
    description:
      "Automatically track upcoming service mileage plus roadtax and insurance expiry dates with optional push notifications.",
  },
  {
    icon: FileSpreadsheet,
    title: "Stored in Your Google Drive",
    description:
      "Your records live in a Google Sheet and receipt folder inside your own Google Drive — no separate third-party database holds your service history.",
  },
  {
    icon: Share2,
    title: "Revocable Share Links",
    description:
      "Generate time-limited, read-only links to share specific maintenance records with mechanics or buyers, and revoke them anytime.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-zinc-950 text-zinc-100 relative overflow-hidden font-sans">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-blue-600/15 rounded-[100%] blur-[130px] opacity-70" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[600px] h-[500px] bg-indigo-500/15 rounded-[100%] blur-[120px] opacity-50" />

      {/* Public Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-4 border-b border-zinc-800/70">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700/70 rounded-xl flex items-center justify-center shadow-inner">
            <Car className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]" strokeWidth={1.75} />
          </div>
          <span className="font-bold text-white tracking-tight text-base sm:text-lg">
            Vehicle Maintenance App
          </span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-zinc-400">
          <Link href="/workshops" className="hover:text-white transition-colors">
            Workshop Finder
          </Link>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors hidden sm:inline">
            Terms
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-16">
        {/* Hero + Sign In Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* App Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5" />
              Personal Vehicle Logbook &amp; Service Tracker
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[1.1]">
              Vehicle Maintenance{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                App
              </span>
            </h1>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Vehicle Maintenance App helps car and motorcycle owners organise
              their entire garage in one place. Track mileage, log maintenance
              services and receipts, monitor roadtax and insurance renewals, and
              sync everything directly to your personal Google Drive and Google
              Sheets.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/workshops"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-emerald-600/20"
              >
                <MapPin className="w-4 h-4" />
                Try Workshop Finder (No Login Required)
              </Link>
              <a
                href="#google-data-usage"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                How Google data is used
              </a>
            </div>
          </div>

          {/* Sign-In Card */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-900/70 backdrop-blur-2xl border border-zinc-800/80 p-8 sm:p-9 rounded-[2rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700/60 rounded-2xl flex items-center justify-center shadow-inner">
                  <Car className="w-8 h-8 text-white drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]" strokeWidth={1.5} />
                </div>
              </div>

              <div className="text-center space-y-2 mb-7">
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Access Your Garage
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Sign in with your Google Account to create or open your
                  personal vehicle maintenance spreadsheet and receipt folder.
                </p>
              </div>

              <GoogleSignInButton label="Sign in with Google" />

              <p className="mt-5 text-[11px] text-zinc-500 text-center leading-relaxed">
                By signing in, you agree to our{" "}
                <Link href="/terms" className="text-zinc-300 underline hover:text-white">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-zinc-300 underline hover:text-white">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Core Features Grid */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              What You Can Do
            </h2>
            <p className="text-zinc-400 text-sm">
              Built to keep maintenance records organised, accessible, and under
              your own control.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-5 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Google API Data Usage Disclosure */}
        <section
          id="google-data-usage"
          className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-7 sm:p-9 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Why We Request Google Account Access
              </h2>
              <p className="text-xs text-zinc-400">
                Vehicle Maintenance App only requests the permissions required
                for core functionality.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/70 space-y-1.5">
              <h3 className="font-semibold text-white">Google Profile &amp; Email</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Used solely to sign you in and display your name on your
                personal dashboard.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/70 space-y-1.5">
              <h3 className="font-semibold text-white">Google Sheets</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Used to create, read, and update your personal{" "}
                <span className="text-zinc-200">Vehicle Maintenance App Data</span>{" "}
                spreadsheet and shared link records.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/70 space-y-1.5">
              <h3 className="font-semibold text-white">Google Drive (App Files Only)</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Uses the narrow <code className="text-blue-300">drive.file</code>{" "}
                permission to manage only the spreadsheets and uploaded receipt
                images created by this app.
              </p>
            </div>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            Vehicle Maintenance App&apos;s use and transfer of information
            received from Google APIs to any other app will adhere to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline inline-flex items-center gap-1"
            >
              Google API Services User Data Policy
              <ExternalLink className="w-3 h-3" />
            </a>
            , including the Limited Use requirements. We never sell, rent, or
            share your Google user data with advertisers or third parties. Read
            our full{" "}
            <Link href="/privacy" className="text-blue-400 hover:text-blue-300 underline">
              Privacy Policy
            </Link>{" "}
            for details on storage, security, and revoking access.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 py-8 border-t border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>
          &copy; {new Date().getFullYear()} Vehicle Maintenance App &middot;
          Developed by Ammar Faiz Bin Ahmad
        </p>
        <div className="flex items-center gap-5 font-medium">
          <Link href="/privacy" className="hover:text-zinc-200 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-zinc-200 transition-colors">
            Terms of Service
          </Link>
          <Link href="/workshops" className="hover:text-zinc-200 transition-colors">
            Workshop Finder
          </Link>
        </div>
      </footer>
    </div>
  );
}
