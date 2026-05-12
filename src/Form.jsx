import { useState } from 'react';

const Form = ({ addColor }) => {
  const [color, setColor] = useState('#645cff');
  const [number, setNumber] = useState(10);
  const handleChange = (e) => {
    setColor(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    addColor(color, number);
  };
  return (
    <section className="container">
      <h5>Color Generator</h5>
      <form className="color-form" onSubmit={handleSubmit}>
        <input
          type="color"
          name="color"
          id="color"
          value={color}
          placeholder="#645cff"
          onChange={handleChange}
        />
        <input
          type="text"
          name="text"
          id="text"
          value={color}
          placeholder="#645cff"
          onChange={handleChange}
        />
        <input
          type="number"
          name="number"
          id="number"
          min={1}
          max={100}
          // value={number}
          placeholder="The number of shades"
          onChange={(e) => setNumber(e.target.value)}
        />
        <button type="submit" className="btn" style={{ background: color }}>
          submit
        </button>
      </form>
    </section>
  );
};
export default Form;
