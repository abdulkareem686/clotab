import type { CSSProperties, ElementType, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

function offset(direction: Direction, distance: number) {
  switch (direction) {
    case "left":
      return { x: -distance, y: 0 };
    case "right":
      return { x: distance, y: 0 };
    case "down":
      return { x: 0, y: -distance };
    case "none":
      return { x: 0, y: 0 };
    default:
      return { x: 0, y: distance };
  }
}

/**
 * Declarative scroll-reveal wrapper.
 *
 * This is intentionally a *server* component: it only emits a `data-reveal`
 * attribute and CSS custom properties. `RevealController` (one client component
 * mounted in the root layout) observes every marked element and adds
 * `.is-revealed`.
 *
 * The hidden state lives behind `html.js`, which an inline script sets before
 * first paint. Consequences:
 *  - no flash of unstyled content in a normal browser;
 *  - with JavaScript disabled, every element renders fully visible;
 *  - crawlers and text browsers always receive readable content.
 */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  duration = 0.7,
  direction = "up",
  distance = 22,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  distance?: number;
  /** Kept for API compatibility; the controller reveals each element once. */
  once?: boolean;
  amount?: number;
}) {
  const Tag = as as ElementType;
  const from = offset(direction, distance);
  const style = {
    "--reveal-delay": `${delay}s`,
    "--reveal-duration": `${duration}s`,
    "--reveal-x": `${from.x}px`,
    "--reveal-y": `${from.y}px`,
  } as CSSProperties;

  return (
    <Tag data-reveal="" style={style} className={className}>
      {children}
    </Tag>
  );
}

export function StaggerGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
}) {
  const Tag = as as ElementType;
  return <Tag className={className}>{children}</Tag>;
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Tag = as as ElementType;
  return (
    <Tag
      data-reveal=""
      style={{ "--reveal-duration": "0.65s" } as CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  );
}

/** CSS-only hover lift for cards; neutralised by the reduced-motion rules. */
export function HoverLift({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={[
        "h-full transition-transform duration-300 ease-brand hover:-translate-y-1.5",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
