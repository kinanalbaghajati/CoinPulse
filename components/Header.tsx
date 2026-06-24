'use client'

import React from 'react'
import Link from "next/link";
import Image from "next/image";
import {cn} from "@/lib/utils";
import {usePathname} from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    return (
        <header>
            <div className="main-container inner">
              <Link href="/">
                  <Image src='logo.svg' alt="CoinPuls" width={132} height={40}/>
              </Link>
                <nav >
                    <Link href="/" className={cn('nav-link',{'is-active': pathname == '/' ,'is-home' : true})}>Home</Link>
                    <p>search</p>
                    <Link href="/" className={cn('nav-link', {'is-active':pathname == 'coins'})}>All Coins</Link>
                </nav>
            </div>
        </header>

    )
}










