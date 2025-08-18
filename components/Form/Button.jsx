import './Button.scss';

/*
 * props
 * - label
 * - onClick
 */
const Button = ({className, label, onClick}) => {
  return (
    <button className={`button ${className || ''}`} onClick={onClick}>
      {label}
    </button>
  )
};

export default Button;
