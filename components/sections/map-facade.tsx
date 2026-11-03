"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "@/config/site";

/** Click-to-load Google Map: nothing is requested from Google until the visitor asks. */
export function MapFacade({ query = site.contact.mapQuery }: { query?: string }) {
  const [load, setLoad] = useState(false);
  const q = encodeURIComponent(query);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-surface">
      {load ? (
        <iframe
          title={`Map showing ${query}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="size-full"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-popups"
        />
      ) : (
        <div className="grid size-full place-items-center [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:40px_40px] p-6 text-center">
          <div className="bg-surface p-6">
            <MapPin aria-hidden strokeWidth={1.5} className="mx-auto size-6 text-accent" />
            <p className="mt-3 text-sm text-muted">
              Loading the map shares your IP address with Google.
            </p>
            <button
              type="button"
              onClick={() => setLoad(true)}
              className="mt-4 min-h-11 border border-ink px-4 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
            >
              Load map
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
