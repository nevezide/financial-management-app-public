import {useState} from 'react';
import './YearSelector.scss';

/*
 * props
 * - currentYear
 * - onChange
 */
const YearSelector = (props) => {
  const MIN_YEAR = 1900;
  const MAX_YEAR = 2999;
  const [currentYear, setCurrentYear] = useState(props.currentYear);

  const onBlur = (event) => {
    const newValue = event.target.value;

    if (newValue < MIN_YEAR) {
      setCurrentYear(MIN_YEAR);
      props.onChange(MIN_YEAR);
    } else 
    if (newValue > MAX_YEAR) {
      setCurrentYear(MAX_YEAR);
      props.onChange(MAX_YEAR);
    }
    props.onChange(newValue);
  }

  const onChange = (event) => {
    const newValue = event.target.value;

    setCurrentYear(newValue);
  }

  return (
    <input type="number" min={MIN_YEAR} max={MAX_YEAR} className="year-selector" onBlur={onBlur} onChange={onChange} value={currentYear} />
  )
};

export default YearSelector;
