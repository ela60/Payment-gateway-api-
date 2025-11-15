"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import PaymentCard from "../_component/card";
import { useMerchantConfig } from "./MerchantConfigContext";

export default function paymentOption() {
  const {merchant} = useMerchantConfig();
  const [paymentOptions, setPaymentOptions] = useState([]);
  useEffect(() => {
    if (merchant) {
      const paymentOptions = [
        {
          key: "bkash_agent",
          enabled: merchant.config.bkash_agent,
          src: "/bikashAgent.png",
          alt: "bikash-agent",
          href: "/payment/bikash-agent",
          width: "133",
          height: "133",
        },
        {
          key: "bkash",
          enabled: merchant.config.bkash,
          src: "/bikashPayment.png",
          alt: "bikashPayment",
          href: "/payment/bikash-payment",
          width: "121",
          height: "121",
        },
        {
          key: "nagad_agent",
          enabled: merchant.config.nagad_agent,
          src: "/nogotAgent.png",
          alt: "nogotAgent",
          href: "/payment/nagad-agent",
          width: "128",
          height: "120",
        },
        {
          key: "nagad",
          enabled: merchant.config.nagad,
          src: "/nogotPayment.png",
          alt: "nogotPayment",
          href: "/payment/nogot-payment",
          width: "125",
          height: "120",
        },
      ];
    
      setPaymentOptions(paymentOptions);
    }
  }, [merchant]);
 
  return (
    <PaymentCard image={"/companyLogo.png"}>
      <div className="grid grid-cols-2 md:gap-x-24 gap-x-20 gap-y-10 mt-12">
        {paymentOptions.filter(opt => opt.enabled).map((image, idx) => (
          <Link key={idx} href={image.href}>
            <div className="w-24 sm:w-32 md:w-40">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="w-full h-auto"
                sizes="(max-width: 360px) 96px, (max-width: 640px) 112px, (max-width: 768px) 128px, 160px"
              />
            </div>
          </Link>
        ))}
      </div>
    </PaymentCard>
  );
}
