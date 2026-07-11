import { BaseNode } from "./sharedModule/baseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Math"
      inputs={[{ id: "a" }, { id: "b" }]}
      outputs={[{ id: "result" }]}
    >
      <div>Add / Subtract</div>
    </BaseNode>
  );
};
