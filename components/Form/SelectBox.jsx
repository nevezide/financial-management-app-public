import React, { useState } from 'react';

import './SelectBox.scss';

/*
 * props
 * - fieldName
 * - onChange : function called when select change
 * - options : [{value, label, level}]
 * - defaultValue : selected value
 */
const SelectBox = ({fieldName, defaultValue, options, onChange}) => {
  const [currentValue, setCurrentValue] = useState(defaultValue);

  const selectOptions = options.map((option) => {
    const hasLevel = typeof option.level !== 'undefined';
    const optionLabel = hasLevel ? `${'\xA0'.repeat(option.level * 3)}${option.label}` : option.label;
    return (
      <option key={option.value} value={option.value} className={hasLevel ? `level-${option.level}` : ''}>
        {optionLabel}
      </option>
    );
  });

  const onValueChanged = (event) => {
    onChange(fieldName, event.target.value);
    setCurrentValue(event.target.value);
  }

  return (
    <select
      id={fieldName}
      className='select-box'
      onChange={onValueChanged}
      value={currentValue}
    >
      {selectOptions}
    </select>
  );
};

export default SelectBox;
