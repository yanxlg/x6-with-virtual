import React, { useEffect } from "react";
import { Graph } from "@antv/x6";
import "./index.less";
import data from "./data.json";

import { register } from "@antv/x6-react-shape";

const MyComponent = () => {
  useEffect(() => {
    console.log("node render");
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        textAlign: "center",
        lineHeight: "50px",
        borderRadius: 4,
        border: "1px solid black",
      }}
    >
      节点
    </div>
  );
};

register({
  shape: "custom-node",
  width: 120,
  height: 50,
  effect: ["color"],
  component: MyComponent,
});

export default class Example extends React.Component {
  private container: HTMLDivElement | undefined;

  componentDidMount() {
    const graph = new Graph({
      container: this.container,
      panning: true,
      background: {
        color: "#F2F7FA",
      },
      virtual: true,
    });

    graph.resetCells([
      ...data.nodes.map((node) => graph.createNode(node as any)),
      ...data.edges.map((edge) => graph.createEdge(edge)),
    ]);
  }

  refContainer = (container: HTMLDivElement) => {
    this.container = container;
  };

  render() {
    return (
      <div className="registry-app">
        <div className="app-content" ref={this.refContainer} />
      </div>
    );
  }
}
