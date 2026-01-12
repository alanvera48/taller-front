'use client';
import Image from 'next/image';
import InputComponent from './components/Input';
import { useState } from 'react';

export default function Home() {
  const [setTransactions, transaction] = useState({
    amount: 0,
    description: '',
  });

  const handleValueChange = () => {};

  const handleSubmit = () => {};

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          height: 200,
          width: 200,
          backgroundColor: 'coral',
          padding: 30,
          borderRadius: 20,
        }}
      >
        <h3>Add your transactions</h3>
        <InputComponent
          type={'number'}
          value={transaction.amount}
          onValueChange={handleValueChange}
          name={'Amount'}
        />
        <InputComponent
          type={'text'}
          value={transaction.amount}
          onValueChange={handleValueChange}
          name={'Description'}
        />
        <button>Send</button>
      </form>
    </div>
  );
}
