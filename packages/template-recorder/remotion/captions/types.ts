import { Caption } from "@arckhe-remotion/captions";

export type CaptionPage = {
  captions: Caption[];
};

export type LayoutedCaptions = {
  segments: CaptionPage[];
};
