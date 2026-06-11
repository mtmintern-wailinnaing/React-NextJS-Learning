'use client';

import Link from "next/link";
import { act, useState } from "react";

export default function HoveerPrefetchLink({href,children}){
    const [active,setActive] = useState(false);

    return (
        <Link
        href={href}
        prefetch={active ? null : false}
        onMouseEnter={()=>setActive(true)}
        className="text-green-300"
        >{children}</Link>
    )
}