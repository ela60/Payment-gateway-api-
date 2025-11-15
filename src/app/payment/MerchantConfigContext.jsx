"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { getMerchantByCredentials } from "./getMerchantByCredentials";

const MerchantConfigContext = createContext({});

export function useMerchantConfig() {
  return useContext(MerchantConfigContext);
}

export function MerchantConfigProvider({ children }) {
  const [merchantConfig, setMerchantConfig] = useState({});
  const api_key = "pk_603fdeade3c410ec6483859bace5616cc55f9bc38cc4fbbf04f6fc413dbb2c57";
  const api_secret = "sk_cd792b3726c26d7e45dc53f45edea522a49a2ef795a340686d551f72db223d81";

  useEffect(() => {
    async function fetchConfig() {
      try {
        const config = await getMerchantByCredentials(api_key, api_secret);
        setMerchantConfig(config);
      } catch (e) {
        setMerchantConfig({});
      }
    }
    fetchConfig();
  }, []);

  return (
    <MerchantConfigContext.Provider value={merchantConfig}>
      {children}
    </MerchantConfigContext.Provider>
  );
} 