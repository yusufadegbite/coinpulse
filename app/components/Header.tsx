"use client"
import Link from 'next/link'  // ✅ not from lucide-react
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React from 'react'
import { cn } from '@/lib/utils'


const Header = () => {
    
    const pathname = usePathname();

  return (
    <header>
        <div className="main-container inner">
            <Link href="/">
                <Image
                    src="/logo.svg"
                    alt="Coinpulse Logo"
                    width={132}
                    height={40}
                />
            </Link>

            <nav>
                <Link href="/" className={cn('nav-link', {
                    'isActive' : pathname === '/',
                    'isHome' : true
                })}>Home</Link>
                <p className="">Search Modal</p>

                <Link href="/coins" className={cn('nav-link', {
                    'isActive' : pathname === '/coins'
                })}>All Coins</Link>
            </nav>
        </div>
    </header>
  )
}

export default Header;