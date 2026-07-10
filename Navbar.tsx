'use client';
import Link from 'next/link';
import Logo from './Logo';
export default function Navbar(){return <header className='sticky top-0 bg-white/80 backdrop-blur border-b'><nav className='mx-auto max-w-7xl flex items-center justify-between p-4'><Logo/><div className='hidden md:flex gap-6'><Link href='/'>Home</Link><Link href='#about'>About</Link><Link href='#contact'>Contact</Link></div></nav></header>}