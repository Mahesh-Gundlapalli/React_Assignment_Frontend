import { BaseNode } from "./sharedModule/baseNode";

export const JSONNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="JSON"
      inputs={[{ id: "json" }]}
      outputs={[{ id: "parsed" }]}
    >
      <div>
        <textarea
          rows={3}
          placeholder="Paste JSON..."
          style={{ width: "100%" }}
        />
      </div>
    </BaseNode>
  );
};
