import React from 'react';

interface InputsProps {
  type: string;
  value: number | string;
  onValueChange: () => void;
  name: string;
}
const InputComponent = ({ type, value, onValueChange, name }: InputsProps) => {
  return (
    <div className='items-center justify-center'>
      <h5
        style={{
          color: 'black',
          fontWeight: 'bold',
        }}
      >
        {name}
      </h5>
      <input type={type} value={value} onChange={onValueChange} />
    </div>
  );
};

export default InputComponent;
