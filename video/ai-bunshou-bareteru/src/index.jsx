import {registerRoot, Composition} from 'remotion';
import {Main, TOTAL} from './Main';
registerRoot(() => <Composition id="Main" component={Main} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />);
