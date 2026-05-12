import { nanoid } from 'nanoid';
import SingleColor from './SingleColor';

const ColorList = ({ colorList }) => {
  return (
    <section className="colors">
      {colorList.map((colorItem) => {
        return <SingleColor colorItem={colorItem} key={nanoid()} />;
      })}
    </section>
  );
};
export default ColorList;
