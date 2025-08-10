"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  return ( 
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">User Profile App</h1>
      <p className="text-gray-600 mt-2">Step 1: Basic setup complete</p>
    </main>
  );
}
