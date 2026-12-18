import { useState } from "react";

function ConditionalRederingDemo() {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div>
      <h1 className="text-3xl">Wireless head phones</h1>
      <p>Price : ₹ 10,000</p>

      <button className="bg-sky-300 text-red-500 p-3" onClick={toggleDetails}>
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && <p>Bluetooth, foldable design, carry bag included</p>}
    </div>
  );
}

export default ConditionalRederingDemo;
