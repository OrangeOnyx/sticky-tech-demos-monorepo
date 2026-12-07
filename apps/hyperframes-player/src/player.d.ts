import type { HyperframesPlayer } from "@hyperframes/player";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "hyperframes-player": React.DetailedHTMLProps<
        React.HTMLAttributes<HyperframesPlayer>,
        HyperframesPlayer
      > & {
        controls?: boolean;
        muted?: boolean;
        srcdoc?: string;
        width?: number | string;
        height?: number | string;
      };
    }
  }
}
