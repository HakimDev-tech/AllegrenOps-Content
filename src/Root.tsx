import React from "react";
import {Composition} from "remotion";
import {J1Reel} from "../J1/reel/Video";
import {J1Short} from "../J1/short/Video";

export const RemotionRoot: React.FC = () => <>
  <Composition id="J1-Reel" component={J1Reel} durationInFrames={900} fps={30} width={1080} height={1920}/>
  <Composition id="J1-Short" component={J1Short} durationInFrames={750} fps={30} width={1080} height={1920}/>
</>;
