import { Component } from "react";

export default class LifeCycleDemo extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
        console.log("Creating Components.....");
    }
    componentDidMount() {
        console.log("We can call API here....and our component is reached to UI")
    }
    componentDidUpdate(prevProps, prevState) {
        console.log(`Component DidUpdate: old value: ${prevState.count} => new value: ${this.state.count}`)
    }
    componentWillUnmount() {
        console.log("Components will be unmounted....")
    }

    render() {
        console.log("We are rendering....");
        return (
            <div style={{ padding: '20px', background: '#fff3cd', borderRadius: '8px', margin: '20px auto', maxWidth: '400px' }}>
                <h3>{this.props.title}</h3>
                <p>Current State: {this.state.count}</p>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    Increase (Trigger Update)
                </button>
            </div>
        )
    }
}