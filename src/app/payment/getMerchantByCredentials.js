"use server";

import { cookies } from "next/headers";

export async function getMerchantByCredentials(api_key, api_secret) {
  const res = await fetch("http://localhost:8000/api/merchants/get-by-credentials", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ api_key, api_secret }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch merchant data");
  }

  const data = await res.json();


  return {
    merchant: data.merchant,
    agentConfig: data.agentConfig,
  };
} 