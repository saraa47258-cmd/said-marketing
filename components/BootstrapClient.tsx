"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // dynamically import bootstrap JS on client side
    import("bootstrap/dist/js/bootstrap.bundle.min.js" as string);
  }, []);
  return null;
}
