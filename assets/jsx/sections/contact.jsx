/* global React, Reveal, RevealLayer, SplitHeading, profile */
/*
 * Contact: one open layout on the section's own background rather than two
 * boxed panels. Heading across the top; below it the direct ways to reach me
 * on the left (the email large, with a copy button, then availability, hours
 * and place as ruled rows) and the form on the right, in a single white card
 * with underline-only fields.
 *
 * The form posts to /api/contact (src/handler/contact/send.rs), which keeps
 * the message and emails it to me. `website` is a honeypot: hidden from
 * people, so only a bot fills it in, and the server quietly drops those.
 */
function Contact() {
  const { useState, useRef, useEffect } = React;
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [errors, setErrors] = useState({});
  // idle → sending → sent | error. `serverError` is the server's own wording.
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const set = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Please enter a valid email";
    if (form.message.trim().length < 10) next.message = "Tell me a little more (10+ characters)";
    if (form.message.trim().length > 5000) next.message = "That's a bit long (5000 characters max)";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "", website: "" });
        return;
      }
      let msg = "";
      try {
        msg = (await res.json()).message || "";
      } catch (_) {}
      setServerError(msg || "Something went wrong sending that.");
      setStatus("error");
    } catch (_) {
      setServerError("Couldn't reach the server — check your connection.");
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1800);
    } catch (_) {
      // Clipboard can be refused (insecure origin, permissions); the address
      // is right there as a link, so there is nothing else to do.
    }
  };

  const field = (bad) =>
    "w-full border-0 border-b bg-transparent px-0 py-3 text-[16px] outline-none transition-colors duration-300 placeholder:text-muted focus:border-ink " +
    (bad ? "border-vermilion" : "border-line");

  const details = [
    {
      label: "Availability",
      value: `${profile.availability} (${profile.timezone}), and to freelance projects`,
    },
    { label: "Open hours", value: profile.hours },
    { label: "Based in", value: profile.location },
  ];

  return (
    <section id="contact" className="bg-bone pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pb-40 lg:pt-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <div>
            <RevealLayer distance={18}>
              <p className="meta flex items-center gap-3 text-muted-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </p>
            </RevealLayer>
            <SplitHeading
              as="h2"
              text="Let's create together"
              accentWords={[2]}
              className="display text-display-lg mt-6 max-w-[12ch]"
            />
          </div>
          <RevealLayer delay={0.1} distance={20}>
            <p className="max-w-md text-[15px] leading-[1.75] text-muted-2 lg:pb-3">
              Tell me what you&apos;re building and I&apos;ll come back with an honest read on
              scope, timeline, and whether I&apos;m the right fit.
            </p>
          </RevealLayer>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          {/* Direct details */}
          <Reveal from="left" scaleFrom={1} distance={30}>
            <p className="meta text-muted-2">Email me directly</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="group display-tight inline-flex items-center gap-3 break-all text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold normal-case transition-colors duration-300 hover:text-vermilion"
              >
                {profile.email}
                <span className="inline-block text-[0.7em] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="meta rounded-full border border-line px-4 py-2 text-muted-2 transition-colors duration-300 hover:border-ink hover:text-ink"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <dl className="mt-12 border-t border-line">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="grid gap-1 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="meta pt-0.5 text-muted-2">{d.label}</dt>
                  <dd className="text-[15px] leading-[1.6]">{d.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Form */}
          <Reveal from="right" scaleFrom={0.98} distance={30} delay={0.08}>
            {status === "sent" ? (
              <div
                role="status"
                className="flex min-h-[24rem] flex-col items-start justify-center rounded-2xl border border-line bg-paper p-7 sm:p-10 lg:p-12"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-[20px] text-emerald-600">
                  ✓
                </span>
                <h3 className="display-tight mt-6 text-3xl font-bold">Message sent</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-[1.7] text-muted-2">
                  Thanks — it&apos;s in my inbox. I&apos;ll get back to you at the address you
                  gave.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="meta mt-8 rounded-full border border-line px-5 py-2.5 text-muted-2 transition-colors duration-300 hover:border-ink hover:text-ink"
                >
                  Send another
                </button>
              </div>
            ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-line bg-paper p-7 sm:p-10 lg:p-12"
            >
              {/* Honeypot: off-screen and out of the tab order, so people
                  never fill it; bots that fill every input do. */}
              <div
                aria-hidden
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
              >
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={set("website")}
                />
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="meta block text-muted-2">
                    Name
                  </label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    className={field(errors.name)}
                  />
                  {errors.name && <p className="meta mt-2 text-vermilion">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="meta block text-muted-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="jane@company.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={field(errors.email)}
                  />
                  {errors.email && <p className="meta mt-2 text-vermilion">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-8">
                <label htmlFor="message" className="meta block text-muted-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="A short description of the project…"
                  aria-invalid={!!errors.message}
                  className={`${field(errors.message)} resize-none`}
                />
                {errors.message && <p className="meta mt-2 text-vermilion">{errors.message}</p>}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                {status === "error" ? (
                  <p role="alert" className="max-w-xs text-[13px] leading-[1.6] text-vermilion">
                    {serverError}{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                      Email me directly
                    </a>
                    .
                  </p>
                ) : (
                  <p className="text-[13px] text-muted-2">Goes straight to my inbox.</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-4 rounded-full bg-ink py-2 pl-7 pr-2 text-white transition-colors duration-400 hover:bg-vermilion disabled:cursor-wait disabled:opacity-70 disabled:hover:bg-ink"
                >
                  <span className="meta">{status === "sending" ? "Sending…" : "Send message"}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-transform duration-400 group-hover:translate-x-0.5">
                    {status === "sending" ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      "→"
                    )}
                  </span>
                </button>
              </div>
            </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
