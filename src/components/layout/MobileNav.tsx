"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Menu,
    X,
    MessageSquare,
    FolderOpen,
    Sparkles,
} from "lucide-react";

export default function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Hamburger button */}
            <button
                onClick={() => setIsOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            >
                <Menu size={22} />
            </button>

            {/* Mobile navigation overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    {/* Background overlay */}
                    <button
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation menu"
                        className="absolute inset-0 h-full w-full bg-black/40"
                    />

                    {/* Navigation panel */}
                    <aside
                        id="mobile-navigation"
                        className="absolute left-0 top-0 flex h-full w-72 flex-col bg-white p-5 shadow-xl"
                    >
                        {/* Logo and close button */}
                        <div className="mb-10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                                    <Sparkles size={19} />
                                </div>
                                <span className="text-lg font-semibold">AI Intern</span>
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                aria-label="Close navigation menu"
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Workspace
                        </p>

                        <nav className="space-y-1">
                            <Link
                                href="/"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 rounded-lg bg-indigo-50 px-3 py-2.5 text-sm font-medium text-indigo-700"
                            >
                                <MessageSquare size={18} />
                                Ask AI
                            </Link>

                            <Link
                                href="/documents"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                            >
                                <FolderOpen size={18} />
                                My documents
                            </Link>
                        </nav>
                    </aside>
                </div>
            )}
        </>
    );
}
