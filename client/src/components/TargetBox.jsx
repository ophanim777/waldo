function TargetBox({
  x,
  y,
  onSelect
}) {
  return (
    <div
      className="target-box"
      style={{
        left: x,
        top: y
      }}
    >
      <button
        onClick={() => onSelect("Waldo")}
      >
        Waldo
      </button>

      <button
        onClick={() => onSelect("Wizard")}
      >
        Wizard
      </button>

      <button
        onClick={() => onSelect("Wilma")}
      >
        Wilma
      </button>
    </div>
  );
}

export default TargetBox;