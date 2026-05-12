import Form from './Form';
import ColorList from './ColorList';
import Values from 'values.js';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const [colorList, setColorList] = useState(new Values('#645cff').all(10));
  const addColor = (color, number = 10) => {
    try {
      setColorList(new Values(color).all(100 / number));
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <main>
      <Form addColor={addColor} />
      <ColorList colorList={colorList} />
      <ToastContainer position="top-center" />
    </main>
  );
};
export default App;
