type SizeKey = "sm" | "md" | "lg" | "full";
type AlignKey = "left" | "center" | "right";

const SIZE_CLASSES: Record<SizeKey, string> = {
  sm: "max-w-xs",
  md: "max-w-md",
  lg: "max-w-lg",
  full: "w-full",
};

const ALIGN_CLASSES: Record<AlignKey, string> = {
  left: "",
  center: "block mx-auto",
  right: "block ml-auto",
};

type BlogImageProps = React.ComponentPropsWithoutRef<"img"> & { node?: unknown };

const BlogImage = ({ src, alt, ...props }: BlogImageProps) => {
  const filename = src ? src.split("/").pop()?.split("?")[0] ?? "image" : "image";

  // Pipe syntax: "Caption|sm|center" — size and align are optional, order-independent
  const parts = (alt ?? "").split("|").map((p) => p.trim());
  const caption = parts[0];
  const modifiers = parts.slice(1);

  const sizeKey = modifiers.find((m): m is SizeKey => m in SIZE_CLASSES);
  const alignKey = modifiers.find((m): m is AlignKey => m in ALIGN_CLASSES);

  const sizeClass = sizeKey ? SIZE_CLASSES[sizeKey] : "w-full";
  const alignClass = alignKey ? ALIGN_CLASSES[alignKey] : "";

  return (
    <figure className="my-4 space-y-1">
      <div className="text-[10px] font-mono text-muted-foreground">// {filename}</div>
      <img
        src={src}
        alt={caption}
        className={[sizeClass, alignClass, "border border-border"].filter(Boolean).join(" ")}
        {...props}
      />
      {caption && (
        <figcaption className="text-[10px] font-mono text-muted-foreground italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default BlogImage;
export type { BlogImageProps };
