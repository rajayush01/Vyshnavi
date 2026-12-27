import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const ScrollToTop = () => {
  // key changes on every navigation, even /details -> /details
  const { key, pathname, search } = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef({ pathname, search });

  useLayoutEffect(() => {
    const last = previous.current;
    previous.current = { pathname, search };

    // Filters on the same page rewrite the URL; don't jump for those
    const isFilterChange =
      navigationType === "REPLACE" &&
      last.pathname === pathname &&
      last.search !== search;
    if (isFilterChange) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
};

export default ScrollToTop;
