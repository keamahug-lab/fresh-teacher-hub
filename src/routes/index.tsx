import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fresh Teacher's Platform – Lesson Notes, Past Papers \u0026 Schemes of Work" }] }),
  staticData: { importedDocument: { html: { "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: {  } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const menuRoot2 = useRef<Element | null>(null);
  const menuRoot3 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current, menuRoot2.current, menuRoot3.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <div className="library-shell library-desktop-closed">
        <header className="library-appbar wooden-top-bar" ref={node => { menuRoot0.current = node; }}>
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-icon-control"} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} aria-label="Toggle class menu" aria-controls="library-navigation" title="Class menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          </button>
          <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-brand active"} aria-current="page" href="/">
            <span>FRESH TEACHER'S LIBRARY</span>
            <span className="library-brand-caption">For Fresh Teachers &amp; Fresh Kids</span>
          </a>
          <div className="library-appbar-actions">
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-icon-control library-search-control"} aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} aria-label="Search the library" aria-haspopup="dialog" title="Search the library (Ctrl K)" aria-controls="radix-_R_91aq_">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
              <kbd className="library-search-shortcut" aria-hidden="true">Ctrl K</kbd>
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-install-control library-theme-control"} aria-label="Switch to dark theme" title="Switch to dark theme">
              <span aria-hidden="true">🌞</span>
            </button>
          </div>
        </header>
        <aside className="library-sidenav" hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "none" } : ({ transform: "none", display: "none" })} id="library-navigation" aria-label="Class navigation" data-site-import-observed-popup="">
          <div className="library-sidenav-heading">
            <span>Library</span>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-mobile-close library-icon-control"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} aria-label="Close class menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <ImportedNavLibraryNavigation />
        </aside>
        <main className="library-content">
          <div className="library-homepage">
            <h1 style={{ position: "absolute", width: "1px", height: "1px", padding: "0px", margin: "-1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", whiteSpace: "nowrap", border: "0px" } as CSSProperties}>Fresh Teacher's Platform – Uganda Lesson Notes, Past Papers &amp; Schemes of Work</h1>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 leftcurtain"} aria-label="Open library" tabIndex={0} aria-hidden="false">
              <img src="/site-assets/490a94923a65e22b.webp" alt="" fetchPriority="high" decoding="async" />
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rightcurtain"} aria-label="Open library" tabIndex={0} aria-hidden="false">
              <img src="/site-assets/d1d3b96628b65175.webp" alt="" fetchPriority="high" decoding="async" />
            </button>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rope"} aria-label="Open library" tabIndex={0} aria-hidden="false">
              <b className="door-instruction">Tap on the door to enter</b>
              <img className="door-arrow" src="/site-assets/eaf7f80394aec760.webp" alt="" width="70" fetchPriority="high" decoding="async" />
            </button>
            <div className={"\x63ontainer"}>
              <p className="homepage-instruction">Choose one class from the shelf to continue.</p>
              <div className="page-wrapper" inert>
                <div className="shelf-layout shelf-layout-compact">
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Baby Class resources" href="/babyhtml-cc7f09c94ff38969">
                            <img src="/site-assets/f57a76e00771e5f1.webp" alt="Baby Class" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Middle Class resources" href="/middlehtml-88abf617e328b2a7">
                            <img src="/site-assets/dfca778979017570.webp" alt="Middle Class" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Top Class resources" href="/tophtml-69d0824f7a5bac57">
                            <img src="/site-assets/5a766445e6633c95.webp" alt="Top Class" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Primary One resources" href="/p1html-40dd383d6e4bf6b2">
                            <img src="/site-assets/3ea1a8de8f2a5b20.webp" alt="Primary One" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Two resources" href="/p2html-1518021521baaade">
                            <img src="/site-assets/283473cdcb61903d.webp" alt="Primary Two" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Three resources" href="/p3html-fe8098c469b2de36">
                            <img src="/site-assets/51518ec89b792413.webp" alt="Primary Three" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Primary Four resources" href="/p4html-72d1748e1704debd">
                            <img src="/site-assets/7aa67135b5ca371d.webp" alt="Primary Four" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Five resources" href="/p5html-7520d73627a5e9ef">
                            <img src="/site-assets/b6600344f116d2bc.webp" alt="Primary Five" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Six resources" href="/p6html-85b0975e13aacb72">
                            <img src="/site-assets/a851659afe166238.webp" alt="Primary Six" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Seven resources" href="/p7html-d92d53d74e898408">
                            <img src="/site-assets/68d3461efd46ad55.webp" alt="Primary Seven" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Senior One resources" href="/s1html-6b889f87857af1f9">
                            <img src="/site-assets/8f6965c90203167e.webp" alt="Senior One" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Two resources" href="/s2html-2085e22e8b5db240">
                            <img src="/site-assets/dff4329ff80d5e45.webp" alt="Senior Two" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Three resources" href="/s3html-e9dc82f7b15b9bfe">
                            <img src="/site-assets/1c40043575889e96.webp" alt="Senior Three" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Four resources" href="/s4html-61ee47784c9d29ae">
                            <img src="/site-assets/8b0687aa82a12c5d.webp" alt="Senior Four" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Senior Five resources" href="/s5html-c432d4f465ce5031">
                            <img src="/site-assets/73de8411259d3a4b.webp" alt="Senior Five" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Six resources" href="/s6html-3b756b3d7f80c1be">
                            <img src="/site-assets/3842b063bced4cd0.webp" alt="Senior Six" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Tertiary resources" href="/more/tertiary">
                            <img src="/site-assets/2b593f1aa415c428.jpg" alt="Tertiary" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                </div>
                <div className="shelf-layout shelf-layout-wide">
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Baby Class resources" href="/babyhtml-cc7f09c94ff38969">
                            <img src="/site-assets/f57a76e00771e5f1.webp" alt="Baby Class" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Middle Class resources" href="/middlehtml-88abf617e328b2a7">
                            <img src="/site-assets/dfca778979017570.webp" alt="Middle Class" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Top Class resources" href="/tophtml-69d0824f7a5bac57">
                            <img src="/site-assets/5a766445e6633c95.webp" alt="Top Class" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary One resources" href="/p1html-40dd383d6e4bf6b2">
                            <img src="/site-assets/3ea1a8de8f2a5b20.webp" alt="Primary One" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Two resources" href="/p2html-1518021521baaade">
                            <img src="/site-assets/283473cdcb61903d.webp" alt="Primary Two" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Three resources" href="/p3html-fe8098c469b2de36">
                            <img src="/site-assets/51518ec89b792413.webp" alt="Primary Three" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Primary Four resources" href="/p4html-72d1748e1704debd">
                            <img src="/site-assets/7aa67135b5ca371d.webp" alt="Primary Four" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Five resources" href="/p5html-7520d73627a5e9ef">
                            <img src="/site-assets/b6600344f116d2bc.webp" alt="Primary Five" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Six resources" href="/p6html-85b0975e13aacb72">
                            <img src="/site-assets/a851659afe166238.webp" alt="Primary Six" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Primary Seven resources" href="/p7html-d92d53d74e898408">
                            <img src="/site-assets/68d3461efd46ad55.webp" alt="Primary Seven" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior One resources" href="/s1html-6b889f87857af1f9">
                            <img src="/site-assets/8f6965c90203167e.webp" alt="Senior One" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Two resources" href="/s2html-2085e22e8b5db240">
                            <img src="/site-assets/dff4329ff80d5e45.webp" alt="Senior Two" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                  <span className="shelf-row">
                    <div className="bookshelf">
                      <div className="covers">
                        <div className="thumb">
                          <a aria-label="Open Senior Three resources" href="/s3html-e9dc82f7b15b9bfe">
                            <img src="/site-assets/1c40043575889e96.webp" alt="Senior Three" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Four resources" href="/s4html-61ee47784c9d29ae">
                            <img src="/site-assets/8b0687aa82a12c5d.webp" alt="Senior Four" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Five resources" href="/s5html-c432d4f465ce5031">
                            <img src="/site-assets/73de8411259d3a4b.webp" alt="Senior Five" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Senior Six resources" href="/s6html-3b756b3d7f80c1be">
                            <img src="/site-assets/3842b063bced4cd0.webp" alt="Senior Six" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                        <div className="thumb">
                          <a aria-label="Open Tertiary resources" href="/more/tertiary">
                            <img src="/site-assets/2b593f1aa415c428.jpg" alt="Tertiary" width="1654" height="2339" decoding="async" />
                          </a>
                        </div>
                      </div>
                      <img className="shelf-img" src="/site-assets/f4595358901dbb38.webp" alt="" width="1000" height="96" decoding="async" />
                    </div>
                  </span>
                </div>
              </div>
              <audio id="audiocracker" preload="auto" />
            </div>
          </div>
          <ImportedFooter />
        </main>
      </div>
      <div className="whatsapp-chat">
        <div className="hide" id="africavotes-chat" role="dialog" aria-label="Chat with Fresh Teacher">
          <div className="header-chat">
            <div>
              <div className="info-avatar">
                <img src="/site-assets/729555466cf98701.webp" alt="" />
              </div>
              <p>
                <span className="africavotes-name">Fresh Teacher</span>
                <br />
                <small>online{" "}</small>
              </p>
            </div>
            <div className="hide">
              <div id="get-label" />
              <div id="get-nama" />
            </div>
          </div>
          <div />
          <div className={"\x73tart-chat"}>
            <div className="africavotes-chat-body">
              <div className="encryption-notice">
                <i className="fa-solid fa-lock" aria-hidden="true" />
                <span>Messages and calls are end-to-end encrypted. Only people in this chat can read, listen to, or share them. <button className="encryption-learn-more" type="button">Learn more</button></span>
              </div>
              <div className="dAbFpq">
                <div className="eJJEeC" style={{ display: "none", opacity: "0" }}>
                  <div className="hFENyl">
                    <div className="ixsrax" />
                    <div className="dRvxoz" />
                    <div className="kXBtNt" />
                  </div>
                </div>
                <div className="kAZgZq" style={{ opacity: "1" }}>
                  <div className="iSpIQi" id="greeting">Hello, good morning! <i className="fa-solid fa-sun" style={{ color: "rgb(245, 158, 11)" }} aria-hidden="true" /></div>
                </div>
                <div className="eJJEeC" style={{ display: "none", opacity: "0" }}>
                  <div className="hFENyl">
                    <div className="ixsrax" />
                    <div className="dRvxoz" />
                    <div className="kXBtNt" />
                  </div>
                </div>
                <div className="kAZgZq" style={{ opacity: "1" }}>
                  <div className="iSpIQi">How may I help you?</div>
                </div>
              </div>
            </div>
            <div className="blanter-msg">
              <textarea id="chat-input" maxLength={120} placeholder="Message" aria-label="Message" />
              <a aria-label="Send message on WhatsApp" href="#" id="send-it" rel="noopener noreferrer" role="button" target="_blank">
                <svg viewBox="0 0 448 448">
                  <path d="M.213 32L0 181.333 320 224 0 266.667.213 416 448 224z" />
                </svg>
              </a>
            </div>
          </div>
          <div id="get-number" />
          <a className="close-chat" aria-label="Close chat" href="#" role="button">×</a>
        </div>
        <a className="africaVotesChat" aria-expanded="false" aria-label="Show Chat" href="#" role="button" title="WhatsApp">
          <svg width="26" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#eceff1" d="M20.5 3.4A12.1 12.1 0 0012 0 12 12 0 001.7 17.8L0 24l6.3-1.7c2.8 1.5 5 1.4 5.8 1.5a12 12 0 008.4-20.3z" />
            <path fill="#4caf50" d="M12 21.8c-3.1 0-5.2-1.6-5.4-1.6l-3.7 1 1-3.7-.3-.4A9.9 9.9 0 012.1 12a10 10 0 0117-7 9.9 9.9 0 01-7 16.9z" />
            <path fill="#fafafa" d="M17.5 14.3c-.3 0-1.8-.8-2-.9-.7-.2-.5 0-1.7 1.3-.1.2-.3.2-.6.1s-1.3-.5-2.4-1.5a9 9 0 01-1.7-2c-.3-.6.4-.6 1-1.7l-.1-.5-1-2.2c-.2-.6-.4-.5-.6-.5-.6 0-1 0-1.4.3-1.6 1.8-1.2 3.6.2 5.6 2.7 3.5 4.2 4.2 6.8 5 .7.3 1.4.3 1.9.2.6 0 1.7-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z" />
          </svg>
        </a>
      </div>
      <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-floating-install"} aria-expanded={openMenu0 === "observed-2"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-2" ? null : "observed-2"); }} type="button" title="Install the Fresh App" aria-haspopup="dialog" aria-controls="radix-_R_15aq_">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="install-arrow" d="M12 3v12m-5-5 5 5 5-5" />
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        </svg>
        <span className={"\x73r-only"}>Install the Fresh App</span>
      </button>
      <nav className="app-bottom-nav" aria-label="App sections">
        <a className="active" aria-current="page" data-active="true" href="/">
          <span className="app-bottom-nav-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="8" height="18" x="3" y="3" rx="1" />
              <path d="M7 3v18" />
              <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
            </svg>
          </span>
          <span className="app-bottom-nav-label">Library</span>
        </a>
        <a data-active="false" href="/radio">
          <span className="app-bottom-nav-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
              <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
              <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
              <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
              <circle cx="12" cy="12" r="2" />
            </svg>
          </span>
          <span className="app-bottom-nav-label">Fresh Radio<span className="app-bottom-nav-live" aria-hidden="true" /><span className={"\x73r-only"}> — Live</span></span>
        </a>
        <a data-active="false" href="/freshflix">
          <span className="app-bottom-nav-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m17 2-5 5-5-5" />
              <rect width="20" height="15" x="2" y="7" rx="2" />
            </svg>
          </span>
          <span className="app-bottom-nav-label">Fresh TV<span className="app-bottom-nav-live" aria-hidden="true" /><span className={"\x73r-only"}> — Live</span></span>
        </a>
      </nav>
      <aside className="install-ui install-banner" style={{ transform: "translate(-50%)", opacity: "1" }} data-app="library" aria-label="Install the Fresh App">
        <img width="48" height="48" alt="" src="/site-assets/edebcc239ad484fa.png" />
        <div className="install-banner-copy">
          <strong>Fresh App</strong>
          <span>Lesson notes &amp; past papers</span>
          <button type="button">Why install?</button>
        </div>
        <button className="install-ui-primary" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /></svg>Install</button>
        <button className="install-ui-ghost" type="button" aria-label="Remind me later">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </aside>
      <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
      <audio preload="none" />
      <div />
      <div className="qs-dialog" data-state={openMenu0 === "observed-1" ? "open" : ("open")} hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot2.current = node; }} style={openMenu0 === "observed-1" ? { pointerEvents: "auto" } : ({ pointerEvents: "auto", display: "none" })} role="dialog" id="radix-_R_91aq_" tabIndex={-1} aria-labelledby="radix-_R_91aqH1_" data-site-import-observed-popup="">
        <div className="qs-heading">
          <h2 className="text-lg font-semibold leading-none tracking-tight qs-title" id="radix-_R_91aqH1_">Search the library</h2>
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 qs-icon"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} aria-label="Close search" title="Close search">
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
        <div className="qs-results">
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
      <div className={"fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg \x74ranslate-x-[\x2d50%] \x74ranslate-y-[\x2d50%] gap-4 \x62order bg-background p-6 \x73hadow-lg duration-200 \x64ata-[\x73tate=\x6fpen]:\x61nimate-in \x64ata-[\x73tate=\x63losed]:\x61nimate-out \x64ata-[\x73tate=\x63losed]:\x66ade-out-0 \x64ata-[\x73tate=\x6fpen]:\x66ade-in-0 \x64ata-[\x73tate=\x63losed]:\x7aoom-out-95 \x64ata-[\x73tate=\x6fpen]:\x7aoom-in-95 sm:rounded-lg install-ui install-dialog"} data-import-mobile-style={"0"} data-state={openMenu0 === "observed-2" ? "open" : ("open")} hidden={openMenu0 === "observed-2" ? undefined : (true)} ref={node => { menuRoot3.current = node; }} style={openMenu0 === "observed-2" ? { pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties : ({ pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties)} role="dialog" id="radix-_R_15aq_" data-app="library" tabIndex={-1} aria-describedby="radix-_R_15aqH2_" aria-labelledby="radix-_R_15aqH1_" data-site-import-observed-popup="" data-site-import-responsive="409">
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
        <button className={"absolute right-4 top-4 rounded-sm opacity-70 \x72ing-offset-background cursor-pointer transition-opacity hover:opacity-100 \x66ocus:\x6futline-hidden \x66ocus:\x72ing-2 \x66ocus:\x72ing-ring \x66ocus:\x72ing-offset-2 \x64isabled:\x70ointer-events-none \x64ata-[\x73tate=\x6fpen]:\x62g-accent \x64ata-[\x73tate=\x6fpen]:\x74ext-muted-foreground"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button">
          <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className={"\x73r-only"}>Close</span>
        </button>
      </div>
    </>
  );
}

function ImportedNavLibraryNavigation() {
  return (
    <nav aria-label="Library navigation">
      <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-menu-control library-menu-home library-menu-active"} aria-current="page" href="/">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
        <span>Library home</span>
      </a>
      <ul className="library-menu-list">
        <li>
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-menu-control"} type="button" aria-expanded="false">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 7v14" />
              <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
            </svg>
            <span>Nursery Section</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </li>
        <li>
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-menu-control"} type="button" aria-expanded="false">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 7v14" />
              <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
            </svg>
            <span>Primary Section</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </li>
        <li>
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 library-menu-control"} type="button" aria-expanded="false">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 7v14" />
              <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
            </svg>
            <span>Secondary Section</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </li>
      </ul>
    </nav>
  );
}

function ImportedFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <h4>Follow Us</h4>
            <div className="site-footer__social">
              <a aria-label="Follow us on X (Twitter)" href="https://x.com/jesse_comedian" rel="noopener noreferrer" target="_blank" title="Follow us on X (Twitter)">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a aria-label="Follow us on Facebook" href="https://facebook.com/share/18uh7arKyh" rel="noopener noreferrer" target="_blank" title="Follow us on Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a aria-label="Follow us on YouTube" href="https://www.youtube.com/@freshteacher5692" rel="noopener noreferrer" target="_blank" title="Follow us on YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
              <a className="hi" aria-label="Follow us on Instagram" href="https://instagram.com/mutumbajessepaul" rel="noopener noreferrer" target="_blank" title="Follow us on Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a aria-label="Follow us on GitHub" href="https://github.com/Fresh-Teacher" rel="noopener noreferrer" target="_blank" title="Follow us on GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </div>
          </div>
          <div className="site-footer__contact">
            <h4>Contact Us</h4>
            <div className="site-footer__list">
              <a href="tel:+256786812837"><svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>+256786812837</a>
              <a href="tel:+256750687790"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>+256750687790</a>
              <a href="mailto:freshteacheruganda256@gmail.com">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>freshteacheruganda256@gmail.com</span>
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <div className="site-footer__list">
              <a className="ho" href="/about">About Us</a>
              <a className="ho" href="/disclaimer">Disclaimer</a>
            </div>
          </div>
          <div>
            <h4>Legal</h4>
            <div className="site-footer__list">
              <a className="ho" href="/terms">Terms of Service</a>
              <a className="ho" href="/privacy">Privacy Policy</a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© <span>2026</span> Fresh Teacher's Technologies</p>
          <p>Made with <span className="site-footer__heart">❤️</span> by Fresh Teacher</p>
        </div>
      </div>
    </footer>
  );
}
