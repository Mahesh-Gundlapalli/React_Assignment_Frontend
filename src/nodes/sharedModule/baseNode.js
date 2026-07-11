import { Handle, Position } from "reactflow";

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
      style={{
        width,
        minHeight: height,
        border: "1px solid black",
        borderRadius: "8px",
        padding: "10px",
        background: "white",
        position: "relative",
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
      <div style={{ fontWeight: "bold", marginBottom: "10px" }}>{title}</div>

      {/* Node Content */}
      <div>{children}</div>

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
