import Link from "next/link";
import { ArrowLeft, ShieldCheck, ExternalLink } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Vehicle Maintenance App",
    description: "Privacy policy and Google API user data handling for Vehicle Maintenance App",
};

export default function PrivacyPolicy() {
    return (
        <div className="min-h-dvh bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 p-4 sm:p-8 md:p-12 transition-colors">
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                <header className="flex items-center gap-4 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/50 backdrop-blur-xl shadow-sm dark:shadow-none">
                    <Link href="/" className="p-2 -ml-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <ShieldCheck className="w-6 h-6 text-emerald-500" />
                            Privacy Policy
                        </h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                            Vehicle Maintenance App &middot; Last updated: December 2026
                        </p>
                    </div>
                </header>

                <section className="p-8 sm:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 shadow-sm dark:shadow-none space-y-8">

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">1. Information We Access</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            When you sign in to <strong>Vehicle Maintenance App</strong> with Google OAuth 2.0, we only request the permissions needed to provide the app&apos;s core features:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                            <li>
                                <strong>Google Profile &amp; Email (<code>openid</code>, <code>email</code>, <code>profile</code>):</strong> Used to authenticate your account, identify your session, and display your name on your dashboard.
                            </li>
                            <li>
                                <strong>Google Sheets (<code>https://www.googleapis.com/auth/spreadsheets</code>):</strong> Used to create, read, and update your personal <em>Vehicle Maintenance App Data</em> spreadsheet, vehicle registry, maintenance logs, and shared link status inside your own Google Drive.
                            </li>
                            <li>
                                <strong>Google Drive — App Files Only (<code>https://www.googleapis.com/auth/drive.file</code>):</strong> Used strictly to create and manage spreadsheets and uploaded service receipt images created by this app inside your personal Google Drive. We do not access unrelated files in your Google Drive.
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">2. How We Use and Store Your Information</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            Your vehicle records, service logs, and receipt images are stored directly inside your own Google Drive and Google Sheets. We do <strong>not</strong> sell, rent, trade, or share your Google user data with advertisers, data brokers, or unrelated third parties.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                            <li>
                                <strong>Optional Push Notifications:</strong> If you explicitly enable browser push reminders, your browser push subscription and upcoming roadtax/insurance reminder dates are stored temporarily on Vercel KV solely to deliver expiry reminder notifications.
                            </li>
                            <li>
                                <strong>User-Initiated Shared Links:</strong> If you choose to generate a read-only share link for a maintenance record, only the record details included in that link are made viewable to anyone holding that link until it expires or is revoked by you.
                            </li>
                            <li>
                                <strong>Receipt Images:</strong> Uploaded receipts are placed inside a <em>Vehicle Maintenance Receipt</em> folder in your Google Drive so they can be linked from your maintenance spreadsheet.
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">3. Google API Limited Use Compliance</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            Vehicle Maintenance App&apos;s use and transfer of information received from Google APIs to any other app will adhere to the{" "}
                            <a
                                href="https://developers.google.com/terms/api-services-user-data-policy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 dark:text-blue-400 underline inline-flex items-center gap-1"
                            >
                                Google API Services User Data Policy
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            , including the <strong>Limited Use</strong> requirements.
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                            Google user data is only used to provide and maintain the user-facing vehicle tracking features described on our home page. We do not use Google user data to serve advertisements, transfer data for commercial exploitation, or allow humans to read your data except with your explicit consent or as required by law.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">4. Data Security</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            All communication between your browser, our application, and Google APIs is encrypted over HTTPS/SSL. Authentication is handled via Google OAuth 2.0, and we never see or store your Google password. OAuth access and refresh tokens are kept securely in your encrypted session token.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">5. Data Retention, Deletion &amp; Revoking Access</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            You remain in full ownership and control of your data at all times:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                            <li>
                                <strong>Revoke Google Access:</strong> You can revoke Vehicle Maintenance App&apos;s access at any time from your{" "}
                                <a
                                    href="https://myaccount.google.com/permissions"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 dark:text-blue-400 underline"
                                >
                                    Google Account Permissions page
                                </a>
                                .
                            </li>
                            <li>
                                <strong>Delete Your Records:</strong> You may permanently delete the <em>Vehicle Maintenance App Data</em> spreadsheet, the <em>Vehicle Maintenance Blocklist</em> spreadsheet, and the <em>Vehicle Maintenance Receipt</em> folder directly from your Google Drive at any time.
                            </li>
                            <li>
                                <strong>Disable Notifications:</strong> You can turn off browser push notifications at any time via your browser or device settings.
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">6. Contact Us</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            If you have any questions about this Privacy Policy or wish to request deletion of any temporary notification subscription data, please contact the developer, Ammar Faiz Bin Ahmad, via the project repository at{" "}
                            <a
                                href="https://github.com/Interhero/vehicle-maintenance-app/issues"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 dark:text-blue-400 underline"
                            >
                                github.com/Interhero/vehicle-maintenance-app/issues
                            </a>
                            .
                        </p>
                    </div>

                </section>

                <footer className="flex items-center justify-center gap-6 text-xs text-zinc-500 pb-4">
                    <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Home</Link>
                    <span>&middot;</span>
                    <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</Link>
                </footer>

            </div>
        </div>
    );
}
