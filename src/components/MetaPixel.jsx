import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const PIXEL_ID = "2323349174903149";

// Fires a Meta "Lead" conversion. Silently no-ops when the pixel is not loaded.
export function trackLead({ content_name, content_ids, value } = {}) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq("track", "Lead", {
    content_name,
    content_ids,
    value,
    currency: "MAD",
  });
}

export default function MetaPixel() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!window.fbq) {
      /* eslint-disable */
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      /* eslint-enable */

      window.fbq("init", PIXEL_ID, {}, { agent: "Base44" });
    }

    window.fbq("track", "PageView");
  }, [pathname]);

  return (
    <noscript>
      <img
        height="1"
        width="1"
        alt=""
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
      />
    </noscript>
  );
}