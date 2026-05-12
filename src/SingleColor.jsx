import { toast } from 'react-toastify';
const SingleColor = ({ colorItem }) => {
  const saveToClipboard = async () => {
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(`#${colorItem.hex}`);
        toast.success('Color copied to clipboard');
      } catch (error) {
        toast.error('Failed to copy to clipboard');
      }
    } else {
      toast.error('Clipboard access denied');
    }
  };
  return (
    <article
      className={colorItem.type === 'shade' ? 'color color-light' : 'color'}
      style={{ backgroundColor: `#${colorItem.hex}` }}
      onClick={saveToClipboard}
    >
      <p className="percent-value">{colorItem.weight}%</p>
      <p className="color-value">#{colorItem.hex}</p>
    </article>
  );
};
export default SingleColor;
