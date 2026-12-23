import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service | Vehicle Maintenance App",
    description: "Terms of Service for Vehicle Maintenance App",
};

export default function TermsOfService() {
    return (
        <div className="min-h-dvh bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 p-4 sm:p-8 md:p-12 transition-colors">
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                <header className="flex items-center gap-4 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/50 backdrop-blur-xl shadow-sm dark:shadow-none">
                    <Link href="/" className="p-2 -ml-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <FileText className="w-6 h-6 text-blue-500" />
                            Terms of Service
                        </h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                            Vehicle Maintenance App &middot; Last updated: December 2026
                        </p>
                    </div>
                </header>

                <section className="p-8 sm:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 shadow-sm dark:shadow-none space-y-8">

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">1. Agreement to Terms</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            By accessing or using <strong>Vehicle Maintenance App</strong>, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you should not use this application.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">2. Google Account Permissions &amp; Data Ownership</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            To use the core tracking features of Vehicle Maintenance App, you authorise the app to access your basic Google profile, create and manage spreadsheets created for this app via the Google Sheets API, and store app-created spreadsheets and uploaded receipt images via the Google Drive <code>drive.file</code> permission.
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            You retain full ownership of all files created in your Google Drive and may revoke the app&apos;s access at any time through your Google Account Permissions page. We are not responsible for accidental deletion or modification of files performed directly inside your Google Drive.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">3. Disclaimer</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            Vehicle Maintenance App is provided on an &ldquo;as is&rdquo; basis without warranties of any kind, whether expressed or implied, including merchantability, fitness for a particular purpose, or non-infringement. Service mileage intervals, reminders, and workshop routing suggestions are for informational reference only. Always consult a qualified mechanic for professional vehicle servicing and safety advice.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">4. Limitations of Liability</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            In no event shall the developer be liable for any damages (including loss of data, missed renewals, service expenses, or vehicle breakdowns) arising out of the use or inability to use Vehicle Maintenance App.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">5. Modifications &amp; Privacy</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            We may revise these Terms of Service from time to time. Continued use of the application constitutes acceptance of the updated terms. Please also review our{" "}
                            <Link href="/privacy" className="text-blue-600 dark:text-blue-400 underline">
                                Privacy Policy
                            </Link>{" "}
                            for details on how we handle Google user data.
                        </p>
                    </div>

                </section>

                <footer className="flex items-center justify-center gap-6 text-xs text-zinc-500 pb-4">
                    <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Home</Link>
                    <span>&middot;</span>
                    <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</Link>
                </footer>

            </div>
        </div>
    );
}
