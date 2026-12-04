import { Clock, CalendarCheck, PhoneCall, PawPrint } from "lucide-react";
import { slugifyHeading, stayEssentials } from "@/data/site";

const icons = [Clock, PhoneCall, CalendarCheck, PawPrint];

export function StayEssentials({ title = "Good to know before you book", id }) {
  const headingId = id || slugifyHeading(title);

  return (
    <div className="stay-essentials">
      <h2 id={headingId} className="stay-essentials-heading">
        {title}
      </h2>
      <div className="stay-essentials-grid">
        {stayEssentials.map((item, index) => {
          const Icon = icons[index] || Clock;
          return (
            <div key={item.label} className="stay-essential-item">
              <div className="stay-essential-head">
                <Icon aria-hidden="true" size={18} />
                <span>{item.label}</span>
              </div>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
