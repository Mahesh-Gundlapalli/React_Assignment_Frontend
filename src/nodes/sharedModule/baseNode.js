import { Handle, Position } from "reactflow";
import "../../styles/baseNode.css";

export const BaseNode = ({
  id,
  title,
  inputs = [],
  outputs = [],
  children,
  width = 220,
  height = 120,
}) => {
  return (
    <div
      className="base-node"
      style={{
        width,
        minHeight: height,
      }}
    >
      {/* Input Handles */}
      {inputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
          }}
        />
      ))}

      {/* Title */}
      <div className="node-header">{title}</div>

      {/* Node Content */}
      <div className="node-body">{children}</div>

      {/* Output Handles */}
      {outputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
          }}
        />
      ))}
    </div>
  );
};
