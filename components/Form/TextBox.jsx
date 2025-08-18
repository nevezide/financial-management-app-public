import React, { useRef, useEffect, useState } from 'react';

import './TextBox.scss';

/*
 * props
*  - fieldName
 * - defaultValue
 * - onChange
 * - className
 */
const TextBox = (props) => {
  const [isSpanVisible, setIsSpanVisible] = useState(true);
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [currentValue, setCurrentValue] = useState(props.defaultValue);

  const inputRef = useRef();

  useEffect(() => {
    // Put focus on the input field when the component mounts
    if (isInputVisible) {
      inputRef.current.focus();
    }
  }, [isInputVisible]);

  const onClick = () => {
    setIsSpanVisible(false);
    setIsInputVisible(true);
  }

  const onBlur = () => {
    setIsSpanVisible(true);
    setIsInputVisible(false);

    if (currentValue !== props.defaultValue) {
      props.onChange(props.fieldName, currentValue);
    }
  }

  const onValueChanged = (event) => {
    setCurrentValue(event.target.value);
  }

  return (
    <div className='text-box'>
      {isSpanVisible && <span onClick={onClick}>{currentValue}</span>}
      {isInputVisible && <input ref={inputRef} type="text" onBlur={onBlur} onChange={onValueChanged} value={currentValue} />}
    </div>
  );
};

export default TextBox;
