import React, { useState, useEffect } from "react";
import "./App.css";

export default function Control() {
  const [total, setTotal] = useState(0);
  const [amount, setAmount] = useState(0);
  const [deduct, setDeduct] = useState(0);

  const [groups, setGroups] = useState([]);
  const [currentGroup, setCurrentGroup] = useState("");
  const [groupInput, setGroupInput] = useState("")
  const [familyTotal, setFamilyTotal] = useState(0);
  const [familyRemaining, setFamilyRemaining] = useState(0);
  const [familyDeduct, setFamilyDeduct] = useState(0);
  const [showFamily, setShowFamily] = useState(false);

  const [section, setSection] = useState("none");

  useEffect(() => {
    sync();
  }, [
    total,
    amount,
    deduct,
    groups,
    currentGroup,
    familyTotal,
    familyRemaining,
    familyDeduct,
    showFamily,
    section,
  ]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sync = () => {
    localStorage.setItem(
      "bethak",
      JSON.stringify({
        total,
        amount,
        deduct,
        groups,
        currentGroup,
        familyTotal,
        familyRemaining,
        familyDeduct,
        showFamily,
        section,
      })
    );
  };

  const handleFamilyMinus = () => {
    setFamilyRemaining((prev) => prev - familyDeduct);
  };
  const handleFamilyPlus = () => {
    setFamilyRemaining((prev) => prev + familyDeduct);
  };

  const handleMinus = () => setAmount((prev) => prev - deduct);
  const handlePlus = () => setAmount((prev) => prev + deduct);

  const addGroup = () => {
    const name = groupInput.trim();
    if (name && !groups.includes(name)) {
      const updated = [...groups, name];
      setGroups(updated);
      setCurrentGroup(name);
      setGroupInput("");
    }
  };

  const removeGroup = (name) => {
    const updated = groups.filter((g) => g !== name);
    setGroups(updated);
    if (currentGroup === name) setCurrentGroup(updated[0] || "");
  };

  return (
    <div className="control-container">
      <h2>Control Panel</h2>

      <div className="control-display">Remaining: {amount}</div>
      <div className="control-display">Family: {familyRemaining}</div>

      <div className="control-sections">
        {/* MAIN */}
        <div className="section">
          <div className="input-group">
            <label>Total Amount</label>
            <input
              type="number"
              value={total}
              onChange={(e) => {
                setTotal(+e.target.value);
                setAmount(+e.target.value);
              }}
            />
          </div>

          <div className="input-group">
            <label>Deduct Amount</label>
            <input
              type="number"
              value={deduct}
              onChange={(e) => setDeduct(+e.target.value)}
            />
          </div>

          <button className="minus-btn" onClick={handleMinus}>
            −
          </button>
          <button className="minus-btn" onClick={handlePlus}>
            +
          </button>

          <div className="inbox">Remaining: {amount}</div>
        </div>

        {/* GROUPS */}
        <div className="section">
          <div className="input-group">
            <label>Add Group</label>
            <div className="group-input">
              <input
                value={groupInput}
                onChange={(e) => setGroupInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addGroup()}
              />
              <button onClick={addGroup}>Add</button>
            </div>
          </div>

          <div className="chips-container">
            {groups.map((g, i) => (
              <div
                key={i}
                className={`chip ${currentGroup === g ? "active-chip" : ""}`}
                onClick={() => setCurrentGroup(g)}
              >
               {g} {/*  <span onClick={() => removeGroup(g)}>×</span> */}
              </div>
            ))}
          </div>
        </div>

        {/* FAMILY */}
        <div className="section">
          <h3>Family</h3>

          <div className="input-group">
            <label>Family Total</label>
            <input
              type="number"
              value={familyTotal}
              onChange={(e) => {
                const v = +e.target.value;
                setFamilyTotal(v);
                setFamilyRemaining(v);
              }}
            />
          </div>

          <div className="input-group">
            <label>Family Deduct</label>
            <input
              type="number"
              value={familyDeduct}
              onChange={(e) => setFamilyDeduct(+e.target.value)}
            />
          </div>

          <button className="minus-btn" onClick={handleFamilyMinus}>
            −
          </button>
          <button className="minus-btn" onClick={handleFamilyPlus}>
            +
          </button>

          <label>
            <input
              type="checkbox"
              checked={showFamily}
              onChange={(e) => setShowFamily(e.target.checked)}
            />{" "}
            Show Family
          </label>

          <div className="inbox">Remaining: {familyRemaining}</div>
        </div>

        {/* OPTIONS */}
        <div className="section">
          <div className="input-group">
            <label>Section</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="none">None</option>
              <option value="gents">مردو</option>
              <option value="ladies">بيراؤ</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

// Group Nammes: فخري،سيفي،محمدي،حسيني،برهاني،عمادي،طاهري،نجمي،بدري