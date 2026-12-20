import { createElement } from "react";

type CustomElementProps = { tag: string; children?: React.ReactNode } & Record<string, unknown>;

/**
 * Renders a theme custom element (`slideshow-component`, `media-gallery`, `slider-component`, …) as the
 * real tag, so the original base.css tag selectors keep applying. Behaviour is provided by React.
 */
export function CustomElement({ tag, children, ...props }: CustomElementProps) {
  return createElement(tag, props, children);
}
