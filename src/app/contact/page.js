import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/shared/PageHero";

export const metadata = { title: "Contact | PizzaHub" };

const info = [
  { icon: MapPin, label: "Address", value: "Dhaka, Bangladesh" },
  { icon: Phone, label: "Phone", value: "+880 1XXX-XXXXXX" },
  { icon: Mail, label: "Email", value: "hello@pizzahub.com" },
  { icon: Clock, label: "Hours", value: "Daily, 11:00 AM – 11:00 PM" },
];

const field =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-tomato";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Say hello"
        title="Contact Us"
        text="Questions, feedback or a big party order? We would love to hear from you."
      />
      <section className="mx-auto grid max-w-[1216px] gap-10 px-5 py-14 lg:grid-cols-2">
        <div className="space-y-4">
          {info.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-3xl border border-line bg-white p-5"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-deep text-tomato">
                <Icon size={22} />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                  {label}
                </p>
                <p className="text-[16px] font-semibold text-ink">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="space-y-4 rounded-3xl border border-line bg-cream-deep p-6 sm:p-8">
          <input type="text" placeholder="Your name" className={field} />
          <input type="email" placeholder="Email address" className={field} />
          <textarea rows={5} placeholder="Your message" className={field} />
          <button type="submit" className="btn-dark focus-ring">
            Send message
          </button>
        </form>
      </section>
    </>
  );
}