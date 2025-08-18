import {useState} from 'react';
import './MonthSelector.scss';

/*
 * props
 * - currentMonth
 * - onChange
 */
const MonthSelector = (props) => {
  const [currentMonth, setCurrentMonth] = useState(props.currentMonth);

  const onBlur = (event) => {
    const newValue = event.target.value;
    props.onChange(newValue);
  }

  const onChange = (event) => {
    const newValue = event.target.value;

    setCurrentMonth(newValue);
  }

  return (
    <input type="month" className="month-selector" onBlur={onBlur} onChange={onChange} value={currentMonth} />
  )
};

export default MonthSelector;
