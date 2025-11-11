"use client"

import Image from "next/image";
import Link from "next/link";
import React from "react";
import NavItems from "./nav-items";
import { Dropdown } from "./dropdown";

const header = () => {
  return (
    <header className="header top-0 sticky">
      <div className="container header-wrapper">
        <Link href={"/"}>
          <Image
            src={"/assets/icons/logo.svg"}
            alt="header-image"
            width={140}
            height={32}
            className="h-8 w-auto cursor-pointer"
          />
        </Link>
        <nav className="hidden sm:block">
          <NavItems />
        </nav>

        <Dropdown/>
      </div>
    </header>
  );
};

export default header;
