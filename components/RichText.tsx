import { PortableText, type PortableTextBlock, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { imageUrl } from "@/lib/content";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const src = imageUrl(value, 1600);
      if (!src) return null;
      return (
        <figure style={{ margin: "2em 0" }}>
          <Image src={src} alt={value.alt || ""} width={1600} height={1067} sizes="(max-width:800px) 92vw, 760px" style={{ width: "100%", height: "auto", borderRadius: 14 }} />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href || "#";
      const ext = /^https?:/.test(href);
      return (
        <a className="tlink" href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export function RichText({ value }: { value?: PortableTextBlock[] }) {
  if (!value?.length) return null;
  return <PortableText value={value} components={components} />;
}
