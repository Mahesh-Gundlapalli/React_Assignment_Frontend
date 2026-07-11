import { useEffect, useRef, useState } from "react";
import { Handle, Position, useUpdateNodeInternals } from "reactflow";
import { BaseNode } from "./sharedModule/baseNode";

const MIN_W = 220;
const MIN_H = 120;

export const parseVariables = (value = "") => {
  const matches = [...value.matchAll(/{{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*}}/g)];
  return [...new Set(matches.map((m) => m[1]))];
};

export const TextNode = ({ id, data }) => {
  const ref = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();
  const [text, setText] = useState(data?.text || "");
  const [variables, setVariables] = useState(() =>
    parseVariables(data?.text || ""),
  );
  const [size, setSize] = useState({ width: MIN_W, height: MIN_H });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.style.height = "auto";
    el.style.height = `${Math.max(48, el.scrollHeight)}px`;

    const lines = text.split("\n");
    const longest = lines.reduce((max, line) => Math.max(max, line.length), 0);
    const next = {
      width: Math.max(MIN_W, Math.min(420, 76 + longest * 8)),
      height: Math.max(MIN_H, 72 + lines.length * 22),
    };

    setSize((prev) =>
      prev.width === next.width && prev.height === next.height ? prev : next,
    );
  }, [text]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  const onChange = (e) => {
    const nextText = e.target.value;
    setText(nextText);
    setVariables(parseVariables(nextText));
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={[]}
      outputs={[{ id: "output" }]}
      width={size.width}
      height={size.height}
    >
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={variable}
          style={{ top: `${80 + index * 25}px` }}
        />
      ))}

      <label className="text-node-label">
        Text:
        <textarea
          ref={ref}
          className="text-node-textarea"
          value={text}
          onChange={onChange}
          rows={3}
          spellCheck={false}
        />
      </label>
    </BaseNode>
  );
};
