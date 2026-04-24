import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { Annotation } from "@/components/Annotation";
import { SpeakButton } from "@/components/SpeakButton";

/**
 * Custom renderers for MDX-emitted elements. Keeps the editorial look
 * consistent with the guide's typography and theme tokens.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Annotation,
    SpeakButton,
    table: (props: ComponentPropsWithoutRef<"table">) => (
      <div className="my-8 overflow-x-auto">
        <table
          className="w-full border-collapse text-left text-[15px]"
          {...props}
        />
      </div>
    ),
    thead: (props: ComponentPropsWithoutRef<"thead">) => (
      <thead
        className="border-b border-rule"
        {...props}
      />
    ),
    th: (props: ComponentPropsWithoutRef<"th">) => (
      <th
        className="eyebrow py-3 pr-6 text-left"
        {...props}
      />
    ),
    tr: (props: ComponentPropsWithoutRef<"tr">) => (
      <tr
        className="border-b border-rule"
        {...props}
      />
    ),
    td: (props: ComponentPropsWithoutRef<"td">) => (
      <td
        className="py-3 pr-6 align-top text-ink"
        {...props}
      />
    ),
    ...components,
  };
}
