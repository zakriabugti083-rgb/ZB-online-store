// Modified for the independent student store template.
// app/register/page.tsx
"use client";


import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLockClosed,
} from "react-icons/hi";
import { HiOutlineShoppingBag, HiSparkles } from "react-icons/hi2";


export const dynamic = "force-dynamic";


// ✅ typed easing (Vercel-safe)
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];


// ✅ ZB Store brand config (edit if needed)
const BRAND = {
  name: "ZB Store",
  tagline: "Bags & lifestyle store",
  productImageSrc: "/antitheft-crossbody-bag.jpeg", // ✅ place in /public
  logoSrc: "/zb-logo.png",
};


export default function RegisterPage() {
  const router = useRouter();


  // ✅ name is BACK
  const [form, setForm] = useState({
