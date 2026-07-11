import { BaseNode } from "./sharedModule/baseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={[{ id: "system" }, { id: "prompt" }]}
      outputs={[{ id: "response" }]}
    >
      <div>This is an LLM.</div>
    </BaseNode>
  );
};
