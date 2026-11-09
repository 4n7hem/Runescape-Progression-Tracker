import { useState, useCallback, useEffect } from "react";
import { ReactFlow, addEdge, MarkerType, useNodesState, useEdgesState } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import ImageNode from './ImageNode.tsx';
import { NodePopup, PopupData } from "./NodePopup.tsx";

interface GraphTabProps {
  initialNodes: any[];
  initialEdges: any[];
  storageKey: string;
}

export default function GraphTab({
  initialNodes,
  initialEdges,
  storageKey
}: GraphTabProps) {
  const nodeTypes = {
          imageNode: ImageNode,
      };
      
    const savedNodes =
    JSON.parse(
        localStorage.getItem(`${storageKey}_nodes`) || "null"
    ) || initialNodes;

    const savedEdges =
    JSON.parse(
        localStorage.getItem(`${storageKey}_edges`) || "null"
    ) || initialEdges;
    const [nodes, setNodes, onNodesChange] = useNodesState(savedNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(savedEdges);

    const [popup, setPopup] = useState<PopupData>({
        open: false,
        nodeId: "",
        checked: false,
        title: "",
        description: "",
      });  
  
      const onConnect = useCallback(
      (params) =>
        setEdges((eds) =>
          addEdge(
            { ...params, type: "floating", markerEnd: { type: MarkerType.Arrow } },
            eds
          )
        ),
      [setEdges]
    );
    
    //Persist changes
    useEffect(() => {
    localStorage.setItem(
        `${storageKey}_nodes`,
        JSON.stringify(nodes)
    );
    }, [nodes, storageKey]);

    useEffect(() => {
    localStorage.setItem(
        `${storageKey}_edges`,
        JSON.stringify(edges)
    );
    }, [edges, storageKey]);
  
    // Toggle node clicked state when user clicks
      const onNodeClick = (_: React.MouseEvent, node: any) => {
        setPopup({
          open: true,
          nodeId: node.id,
          checked: node.data.isClicked,
          title: node.data.label,
          description: node.data.description,
        });
      };
    const changeColor = useCallback(
      (nodeId: string) => {
        setNodes((nds) =>
          nds.map((n) =>
            n.id === nodeId
              ? {
                  ...n,
                  data: {
                    ...n.data,
                    isClicked: !n.data.isClicked,
                  },
                }
              : n
          )
        );
      },
      [setNodes]
    );
    const handleCheckedChange = () => {
    changeColor(popup.nodeId);
  
    setPopup(prev => ({
      ...prev,
      checked: !prev.checked,
    }));
  };
  
  return (
    <>
      <div className="page-layout">
        <div className="graph-area"></div>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            fitView />
        </div>
        <div className="details-panel">
          <NodePopup
        isOpen={popup.open}
        title={popup.title}
        description={popup.description}
        checked={popup.checked}
        onClose={() => setPopup(prev => ({
          ...prev,
          open: false,
        }
        ))}
        onCheckedChange={handleCheckedChange} />
        </div>      
      </>
    );
  }
