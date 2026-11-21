import "react";

// The design drives effects with CSS custom properties (--hx, --sx, …) in inline styles.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
