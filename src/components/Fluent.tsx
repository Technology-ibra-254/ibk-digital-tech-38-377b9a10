import { cn } from "@/lib/utils";

// Microsoft Fluent System Icons (MIT), the icon set used by Windows 11
const colour = import.meta.glob("../assets/fluent/*_color.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const line = import.meta.glob("../assets/fluent/*_regular.svg", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;

/** A stand-alone icon. "_color" names keep Windows colours, "_regular" ones follow the text colour. */
const Fluent = ({ name, className }: { name: string; className?: string }) => {
  const path = `../assets/fluent/${name}.svg`;
  if (colour[path]) return <img src={colour[path]} alt="" aria-hidden="true" className={cn("shrink-0", className)} />;
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 [&>svg]:h-full [&>svg]:w-full [&>svg]:fill-current", className)}
      dangerouslySetInnerHTML={{ __html: line[path] }}
    />
  );
};

export default Fluent;
