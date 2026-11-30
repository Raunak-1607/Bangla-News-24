import React from "react";
import NavLinksClient, { CategoryItem } from "./NavLinksClient";

const NavLinks = async () => {
  const res = await fetch("https://news-api-v2.vercel.app/api/categories", {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const categories: CategoryItem[] = data.data;
  const filtered = categories.filter((c) => c.scrapable);

  return <NavLinksClient categories={filtered} />;
};

export default NavLinks;