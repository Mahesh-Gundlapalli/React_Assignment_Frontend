import "./styles/submitButton.css";
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);

  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes,
          edges,
        }),
      });

      const data = await response.json();

      alert(
        `Pipeline Summary
        
        Number of Nodes : ${data.num_nodes}

        Number of Edges : ${data.num_edges}

        Pipeline is DAG : ${data.is_dag ? "Yes ✅" : "No ❌"}`,
      );
    } catch (error) {
      console.error(error);

      alert("Failed to connect to backend.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
