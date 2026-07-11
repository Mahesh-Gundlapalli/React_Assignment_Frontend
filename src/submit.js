// submit.js
import "./styles/submitButton.css";

export const SubmitButton = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button className="submit-button" type="submit">
        Submit
      </button>
    </div>
  );
};
