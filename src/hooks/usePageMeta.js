import { useEffect } from "react";
import { notFoundMeta, pageMeta } from "../data/pageMeta";

// Updates the tab title and description when the route changes
export default function usePageMeta(pathname) {
  useEffect(() => {
    // "/courses/" and "/courses" are the same page
    const path = pathname.replace(/(.)\/$/, "$1");
    const { title, description } = pageMeta[path] ?? notFoundMeta;

    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [pathname]);
}
