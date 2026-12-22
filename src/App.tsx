import { useState, useCallback } from "react";
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import GraphTab from "./components/GraphTab.tsx";
import { meleeNodes, meleeEdges } from "./data/MeleeGraph";
import { rangedNodes, rangedEdges } from "./data/RangedGraph";
import { mageNodes, mageEdges } from "./data/MageGraph";
import CookieConsent from "./components/CookieConsent";
import "./App.css";


export default function App() {

  const [activeTab, setActiveTab] = useState("Melee");

  const currentGraph = {
      Melee: {
        nodes: meleeNodes,
        edges: meleeEdges,
      },
      Ranged: {
        nodes: rangedNodes,
        edges: rangedEdges,
      },
      Mage: {
        nodes: mageNodes,
        edges: mageEdges,
      },
    }[activeTab];

  const tabs = ["Melee", "Ranged", "Mage"];

  return (
    <div className="app">
      <CookieConsent />
      <div className="tabs">
        <a>
          Anthem's Runescape Progression Chart!
        </a>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="content">
          <GraphTab
            key={activeTab}
            initialNodes={currentGraph.nodes}
            initialEdges={currentGraph.edges}
            storageKey={activeTab.toLowerCase()}
          />
      </div>
    </div>
  );
}