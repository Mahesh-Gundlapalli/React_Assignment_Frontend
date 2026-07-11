import { BaseNode } from "./sharedModule/baseNode";

export const APINode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="API"
      inputs={[{ id: "request" }]}
      outputs={[{ id: "response" }]}
    >
      <div>
        <label>
          Endpoint:
          <input type="text" placeholder="/users" />
        </label>
      </div>
    </BaseNode>
  );
};
