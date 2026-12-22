import { JSX, ParentProps } from "solid-js";

// Both ends of the header detach using the same background and border layers.
const HeaderControlSurface = (
  props: ParentProps<{
    side: "left" | "right";
    detachedBackgroundWidth?: string;
    inset?: number | string;
    opacity: number;
    borderOpacity: number;
    tallBackground: boolean;
    contentClass?: string;
    contentStyle?: JSX.CSSProperties;
  }>,
) => (
  <div
    class={props.detachedBackgroundWidth ? "contents" : "fixed top-0 z-[70]"}
    data-header-control={props.side}
    style={{
      left:
        props.side === "left"
          ? typeof props.inset === "string"
            ? props.inset
            : `${props.inset ?? 0}px`
          : undefined,
      right: props.side === "right" ? "0px" : undefined,
      height: "var(--header-height)",
      "--header-control-opacity": props.opacity,
      "--header-control-border-opacity": props.borderOpacity,
    }}
  >
    <div
      data-header-control-background
      style={{
        // A fixed parent would trap the backing and controls in one stacking
        // context. On desktop place just the backing below SideImage (20).
        position: props.detachedBackgroundWidth ? "fixed" : "absolute",
        top: "0px",
        right: "0px",
        width: props.detachedBackgroundWidth ?? "100%",
        height: props.tallBackground ? "10rem" : "var(--header-height)",
        background: "var(--background-rgb)",
        "z-index": props.detachedBackgroundWidth ? "19" : "-1",
        opacity: props.opacity,
        "pointer-events": "none",
      }}
    />
    <div
      class={`select-none hover:!opacity-100 focus-within:!opacity-100 border-b ${props.detachedBackgroundWidth ? "fixed top-0 right-0 z-[70]" : ""} ${props.contentClass ?? ""}`}
      data-header-control-content
      style={{
        width: props.detachedBackgroundWidth,
        ...props.contentStyle,
        opacity: props.opacity,
        "border-color": `rgba(var(--nav-border-r), var(--nav-border-g), var(--nav-border-b), ${props.borderOpacity})`,
      }}
    >
      {props.children}
    </div>
  </div>
);

export default HeaderControlSurface;
