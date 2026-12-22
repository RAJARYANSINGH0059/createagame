import {Component,Suspense,type ReactNode} from 'react';

// Renders nothing if a remote asset fails to load, so the game keeps running.
export default class Optional extends Component<{children:ReactNode},{failed:boolean}>{
  state={failed:false};
  static getDerivedStateFromError(){return{failed:true}}
  render(){return this.state.failed?null:<Suspense fallback={null}>{this.props.children}</Suspense>}
}
