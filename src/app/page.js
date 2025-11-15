"use client";
import Image from 'next/image';
import Link from 'next/link';
import Cookies from 'js-cookie';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [amount, setAmount] = React.useState('');
  const router = useRouter();

  const handleDeposit = () => {
    if (amount) {
      Cookies.set('depositAmount', amount);
      router.push('/payment');
    }
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center mt-24">

        <Image src="/companyLogo.png" alt="Company logo" width={200} height={200} />

        <div className='bg-[#20524778] p-10 rounded-xl'>
          <p className='text-lg mb-4 text-center'>Enter your deposit amount</p>
          <div className='flex md:flex-row flex-col items-center gap-2'>
            <input type="text" className='bg-white px-3 py-1 rounded-lg' value={amount} onChange={e => setAmount(e.target.value)} />
              <button
                className='bg-white cursor-pointer px-8 py-1 rounded-lg'
                onClick={handleDeposit}
              >Deposit</button>
          </div>
        </div>
      </div>
    </>
  );
}
