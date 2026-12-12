"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CaptchaChallenge from "./CaptchaChallenge";

const fields = [
  ["name", "Name"],
  ["dealership", "Dealership Name"],
  ["website", "Website"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["stockVolume", "Stock Volume"],
  ["chatProvider", "Current Chat Provider"]
];

export default function DemoForm({ contact = false }: { contact?: boolean }) {
  const router = useRouter();
  const submitLock = useRef(false);
  const captchaToken = useRef("");
  const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || "6LeHmiEuAAAAAKQIAxU9sUKQVuDUpKhbwee0UI6w";
  const [captchaReset,setCaptchaReset] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
 const [sent,setSent]=useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current) return;
    submitLock.current = true;
    setIsSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData();
    const values = new FormData(form);
    if (!contact && !String(values.get("phone") || "").trim()) {
      setError("Please enter your phone number so we can contact you about your demo.");
      submitLock.current = false;
      setIsSubmitting(false);
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    // Browser-side UX limits; Formspree must enforce service-side abuse controls.
    const limits: Record<string,number> = {name:120,dealership:160,website:2048,email:254,phone:40,stockVolume:40,chatProvider:120,message:3000,_gotcha:200};
    for (const [name,limit] of Object.entries(limits)) {
      const value = values.get(name);
      if (typeof value === "string") {
        if (value.length > limit) {
          setError("Please shorten the details in your enquiry and try again.");
          submitLock.current = false;
          setIsSubmitting(false);
          return;
        }
        formData.set(name,value.trim());
      }
    }

    formData.append("_subject",contact ? "New AutoSalesAI Contact Enquiry" : "New AutoSalesAI Demo Request");
    if (captchaSiteKey) {
      if (!captchaToken.current) {
        setError("Please complete the security check before sending your enquiry.");
        submitLock.current = false;
        setIsSubmitting(false);
        return;
      }
      formData.set("g-recaptcha-response",captchaToken.current);
    }

    try {
      const response = await fetch("https://formspree.io/f/mreveovp", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.status === 429) {
        setError("Too many requests. Please wait a few minutes before trying again, or email contact@autosalesai.co.uk.");
        return;
      }
      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      if(contact) setSent(true); else router.push("/thank-you");
    } catch {
      setError("Something went wrong. Please try again or email contact@autosalesai.co.uk.");
    } finally {
      if (captchaSiteKey) { captchaToken.current=""; setCaptchaReset(count=>count+1); }
      submitLock.current = false;
      setIsSubmitting(false);
    }
  }

  if(sent) return <div role="status" className="rounded-2xl border border-[#F5B800]/30 bg-[#10171c] p-8"><h2 className="text-2xl font-bold">Thank you for getting in touch</h2><p className="mt-4 text-sm leading-7 text-white/70">Your enquiry has been sent. We will reply using the contact details you provided.</p></div>;
 const requiredFields=contact?["name","email"]:["name","dealership","email","phone"];
 const shownFields=contact?fields.filter(([name])=>["name","dealership","email","phone"].includes(name)):fields;
 const control = "mt-2 min-h-12 w-full rounded-lg border border-white/20 bg-[#050b10] px-4 py-3 text-base text-white placeholder:text-white/30 outline-none transition focus:border-[#00BDF2] focus:ring-2 focus:ring-[#00BDF2]/15";
  const placeholders: Record<string,string> = {name:"Your full name",dealership:"Your dealership",website:"https://your-dealership.co.uk",email:"you@your-dealership.co.uk",phone:"Your preferred contact number",stockVolume:"e.g. 40 vehicles",chatProvider:"Provider name, or none"};
  const autocomplete: Record<string,string> = {name:"name",dealership:"organization",website:"url",email:"email",phone:"tel"};
  return <form onSubmit={handleSubmit} aria-labelledby="demo-form-heading" className="rounded-2xl border border-white/15 bg-[#10171c] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.25)] md:p-8">
    <div aria-hidden="true" style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}}><label>Leave this field empty<input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" maxLength={200}/></label></div>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-5"><div><h2 id="demo-form-heading" className="text-2xl font-bold tracking-tight">{contact ? "Send us an enquiry" : "Tell us about your dealership"}</h2><p className="mt-2 text-sm leading-6 text-white/55">{contact ? "Send your question without opening an email app." : "A few details help us make the conversation relevant."}</p></div><p className="text-[11px] text-white/45">* Required fields</p></div>
    <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">{shownFields.map(([name,label])=><label key={name} className="block min-w-0"><span className="text-xs font-semibold text-white/85">{label}{requiredFields.includes(name)?<span className="ml-1 text-[#49d7ff]">*</span>:<span className="ml-2 text-[10px] font-normal text-white/40">Optional</span>}</span><input name={name} type={name==="email"?"email":name==="phone"?"tel":name==="website"?"url":"text"} maxLength={name==="email"?254:name==="website"?2048:name==="phone"||name==="stockVolume"?40:name==="dealership"?160:120} autoComplete={autocomplete[name]} required={requiredFields.includes(name)} placeholder={placeholders[name]} className={control}/></label>)}</div>
    <label className="mt-5 block"><span className="text-xs font-semibold text-white/85">{contact ? "Your message" : "What would you like to explore?"}<span className="ml-2 text-[10px] font-normal text-white/40">{contact ? "Required" : "Optional"}</span></span><textarea name="message" required={contact} maxLength={3000} rows={3} placeholder={contact ? "How can we help?" : "Tell us about your enquiry process, stock sourcing or the challenges you want to solve."} className={`${control} resize-y`}/></label>
    {captchaSiteKey&&<CaptchaChallenge siteKey={captchaSiteKey} onToken={token=>{captchaToken.current=token;}} resetCount={captchaReset}/>}
    <div className="mt-6 flex flex-wrap items-center gap-4"><button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-lg bg-[#F5B800] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#ffd45c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800] disabled:cursor-wait disabled:opacity-50 sm:w-auto">{isSubmitting?"Sending your request...":contact?"Send enquiry":"Request my demo"}<span aria-hidden="true">&rarr;</span></button><p className="text-xs text-white/50">{contact ? "We will reply using your contact details." : "We will contact you to arrange a suitable time."}</p></div>
    {error&&<p role="alert" className="mt-4 rounded-lg border border-red-400/30 bg-red-400/5 p-4 text-sm text-red-300">{error}</p>}
    <p className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-6 text-white/45">AutosalesAI Ltd uses these details to respond to your enquiry{!contact && " and arrange your requested demo"}. The form is processed through Formspree. Read our <Link href="/privacy-policy" className="text-[#efd269] underline underline-offset-4">Privacy Policy</Link> for recipients, retention and your rights. A demo request does not subscribe you to a newsletter. Please do not include sensitive personal information or dealership customer records.</p>
  </form>;
}
