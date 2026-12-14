import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/about.css?raw";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us | Fresh Teacher's Library" }] }),
  staticData: { importedDocument: { html: { "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <div className={"fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg \x74ranslate-x-[\x2d50%] \x74ranslate-y-[\x2d50%] gap-4 \x62order bg-background p-6 \x73hadow-lg duration-200 \x64ata-[\x73tate=\x6fpen]:\x61nimate-in \x64ata-[\x73tate=\x63losed]:\x61nimate-out \x64ata-[\x73tate=\x63losed]:\x66ade-out-0 \x64ata-[\x73tate=\x6fpen]:\x66ade-in-0 \x64ata-[\x73tate=\x63losed]:\x7aoom-out-95 \x64ata-[\x73tate=\x6fpen]:\x7aoom-in-95 \x73m:\x72ounded-lg install-ui install-dialog max-h-[calc(100dvh_-_24px)]"} style={{ pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties} data-import-mobile-style={"0"} role="dialog" id="radix-_R_15aq_" data-state="open" data-app="library" tabIndex={-1} aria-describedby="radix-_R_15aqH2_" aria-labelledby="radix-_R_15aqH1_" hidden data-site-import-observed-popup="" data-site-import-responsive="10">
        <div className="install-dialog-hero">
          <img className="install-dialog-mascot" alt="" width="480" height="683" src="/site-assets/a4014d2ec53b7475.webp" />
        </div>
        <h2 className="text-lg font-semibold leading-none tracking-tight install-dialog-title" id="radix-_R_15aqH1_">Get the Fresh App</h2>
        <p className="text-sm text-muted-foreground install-dialog-text" id="radix-_R_15aqH2_">Take Fresh Teacher’s Library with you — one tap to notes, schemes of work and past papers.</p>
        <ul className="install-dialog-benefits">
          <li>Opens straight from your home screen</li>
          <li>Full-screen, no browser bars</li>
          <li>Free — no app store needed</li>
        </ul>
        <button className="install-ui-primary" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /></svg>Install Fresh App</button>
        <button className={"absolute right-4 top-4 rounded-sm opacity-70 \x72ing-offset-background cursor-pointer transition-opacity hover:opacity-100 \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-ring \x66ocus:\x72ing-offset-2 \x64isabled:\x70ointer-events-none \x64ata-[\x73tate=\x6fpen]:\x62g-accent \x64ata-[\x73tate=\x6fpen]:\x74ext-muted-foreground"} type="button">
          <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className={"\x73r-only"}>Close</span>
        </button>
      </div>
      <div className="qs-dialog" style={{ pointerEvents: "auto", display: "none" }} role="dialog" id="radix-_R_91aq_" data-state="open" tabIndex={-1} aria-labelledby="radix-_R_91aqH1_" hidden data-site-import-observed-popup="">
        <div className="qs-heading">
          <h2 className="text-lg font-semibold leading-none tracking-tight qs-title" id="radix-_R_91aqH1_">Search the library</h2>
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-icon"} aria-label="Close search" title="Close search">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <form className="qs-form" role="search">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
          <input autoComplete="off" spellCheck="false" placeholder="Subject, class or document…" aria-label="Quick search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="quick-search-options" type="search" defaultValue="" {...({ enterkeyhint: "search" } as any)} />
        </form>
        <div className="qs-results [overscroll-behavior:contain]">
          <div className="qs-label">Popular searches</div>
          <div className="qs-status" role="status" />
          <div id="quick-search-options" role="listbox" aria-label="Suggested searches" aria-busy="false">
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-option"} role="option" id="quick-search-option-0" aria-selected="false">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 7h6v6" />
                <path d="m22 7-8.5 8.5-5-5L2 17" />
              </svg>
              <span>Mathematics</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-option"} role="option" id="quick-search-option-1" aria-selected="false">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 7h6v6" />
                <path d="m22 7-8.5 8.5-5-5L2 17" />
              </svg>
              <span>English</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-option"} role="option" id="quick-search-option-2" aria-selected="false">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 7h6v6" />
                <path d="m22 7-8.5 8.5-5-5L2 17" />
              </svg>
              <span>Science</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-option"} role="option" id="quick-search-option-3" aria-selected="false">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 7h6v6" />
                <path d="m22 7-8.5 8.5-5-5L2 17" />
              </svg>
              <span>Social Studies</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-option"} role="option" id="quick-search-option-4" aria-selected="false">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 7h6v6" />
                <path d="m22 7-8.5 8.5-5-5L2 17" />
              </svg>
              <span>Past papers</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-all"}>Browse full search<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></button>
      </div>
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
          <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button className={"inline-flex items-center justify-center rounded-md \x62g-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors \x68over:\x62g-primary/\x390"}>Try again</button>
            <a className={"inline-flex items-center justify-center rounded-md \x62order \x62order-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors \x68over:\x62g-accent"} href="/">Go home</a>
          </div>
        </div>
      </div>
    </>
  );
}
