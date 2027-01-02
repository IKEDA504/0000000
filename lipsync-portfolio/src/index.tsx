import '@fontsource/zen-maru-gothic/500.css';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import {Composition, registerRoot} from 'remotion';
import {Main} from './Main';

const FPS = 50; // 25fpsの顔映像をきれいに2倍で割れる
const Root = () => (
  <Composition id="Main" component={Main} width={1080} height={1920} fps={FPS} durationInFrames={57.5 * FPS} />
);
registerRoot(Root);
