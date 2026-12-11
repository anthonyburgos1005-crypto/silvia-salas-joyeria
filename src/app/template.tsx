import { ViewTransition } from "react";

/** Fundido entre páginas al navegar. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="pagina" exit="pagina" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
