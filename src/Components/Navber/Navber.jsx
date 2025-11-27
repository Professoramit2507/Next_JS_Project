import Link from 'next/link';
import React from 'react';

const Navber = () => {
    return (
        <div className='flex w-full mx-auto justify-center gap-6 p-6 text-black bg-green-200'>
            <Link href='/'>Home</Link>
            <Link href='/products'>Products</Link>
            <Link href='/about'>About</Link>
            <Link href='/contact'>Contact</Link>
            <Link href='/login'>Login</Link>
            <Link href='/register'>Register</Link>

            
        </div>
    );
};

export default Navber;