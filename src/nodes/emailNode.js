import { BaseNode } from "./sharedModule/baseNode";

export const EmailNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Email"
      inputs={[{ id: "content" }]}
      outputs={[{ id: "status" }]}
    >
      <div>
        <label>
          To:
          <input type="email" placeholder="example@mail.com" />
        </label>
      </div>
    </BaseNode>
  );
};
