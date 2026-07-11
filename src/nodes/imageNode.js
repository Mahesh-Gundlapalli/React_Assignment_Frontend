import { BaseNode } from "./sharedModule/baseNode";

export const ImageNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Image"
      inputs={[{ id: "image" }]}
      outputs={[{ id: "processedImage" }]}
    >
      <div>
        <label>
          URL:
          <input type="text" placeholder="Image URL" />
        </label>
      </div>
    </BaseNode>
  );
};
