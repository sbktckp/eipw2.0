"use client";

import { digits, type Convenor } from "@/lib/config";
import Wheel from "./Wheel";
import { useUI } from "./UIProvider";

export default function ContactCard({ person, lead }: { person: Convenor; lead?: boolean }) {
  const { say } = useUI();
  const num = digits(person.phone);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.phone);
      say(`${person.name}’s number copied`);
    } catch {
      say(person.phone);
    }
  };

  return (
    <article className={`person${lead ? " is-lead" : ""}`}>
      <div className="p-head">
        <div className="avatar" aria-hidden="true">
          <Wheel />
          {person.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="avatar-photo" src={person.photo} alt="" width={40} height={40} />
          ) : (
            <b>{person.name[0]}</b>
          )}
        </div>
        <div>
          <span className="p-role">{person.role}</span>
          <h3>{person.name}</h3>
        </div>
      </div>

      <span className="p-phone">
        {person.phone}
      </span>

      <div className="acts">
        <a
          className="btn btn-wa"
          href={`https://wa.me/${num}?text=${encodeURIComponent("Hi! I have a question about EIPW 2.0.")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <button type="button" className="btn btn-copy" onClick={copy} aria-label={`Copy ${person.name}'s number`}>
          Copy
        </button>
      </div>
    </article>
  );
}
