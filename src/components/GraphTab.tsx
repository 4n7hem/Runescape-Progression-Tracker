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

export function mergeNodes<T>(
  defaultNodes: T[],
  savedNodes: T[]
): T[] {
  const savedMap = new Map<string, T>(
    savedNodes.map((node) => [node.id, node])
  );

  // Merge developer nodes with user modifications
  const merged = defaultNodes.map((defaultNode) => {
    const savedNode = savedMap.get(defaultNode.id);

    if (!savedNode) {
      return defaultNode;
    }

    return {
      ...defaultNode,

      // Preserve user positioning
      position: savedNode.position,
      selected: savedNode.selected ? savedNode.selected : false,
        // Developer controls node data
      data: defaultNode.data,
    };
  });

  // Preserve user-created nodes
  const defaultIds = new Set(
    defaultNodes.map((node) => node.id)
  );

  const userNodes = savedNodes.filter(
    (node) =>
      !defaultIds.has(node.id) &&
      node.id.startsWith("user-")
  );

  return [...merged, ...userNodes];
}


export default function GraphTab({
  initialNodes,
  initialEdges,
  storageKey
}: GraphTabProps) {
  const nodeTypes = {
          imageNode: ImageNode,
      };
      
    var savedNodes =
    JSON.parse(
        localStorage.getItem(`${storageKey}_nodes`) || "null"
    ) || initialNodes;

    const savedEdges = initialEdges;

    savedNodes = mergeNodes(initialNodes, savedNodes)
    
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
        const currentNode = nodes.find((n) => n.id === node.id) ;

        if (!currentNode) return;

        setPopup({
            open: true,
            nodeId: currentNode.id,
            checked: currentNode.data.isClicked ? true : false,
            title: currentNode.data.label,
            description: currentNode.data.description,
        });
    };
    const changeColor = useCallback(
    (nodeId: string, checked: boolean) => {
        setNodes((nds) =>
        nds.map((n) =>
            n.id === nodeId
            ? {
                ...n,
                data: {
                    ...n.data,
                    isClicked: checked,
                },
                }
            : n
        )
        );
    },
    [setNodes]
    );
    const handleCheckedChange = (checked: boolean) => {
    setPopup((prev) => ({
        ...prev,
        checked,
    }));

    changeColor(popup.nodeId, checked);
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
        <div className="details-panel"
        style={{
            width: popup.open ? "350px" : "0px",
            padding: popup.open ? "1rem" : "0",
        }}
        >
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
