"use client";

import PaymentCard from "@/app/_component/card";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BikashSuccess() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div>
      <PaymentCard paymentName="Bikash" image="/bikashAgent.png">
        <div className="flex flex-col gap-y-4 justify-center items-center md:px-0 sm:px-24 px-12">
          <svg
            width="80"
            height="80"
            viewBox="0 0 185 185"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <mask
              id="mask0_4_75"
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x="18"
              y="14"
              width="149"
              height="157"
            >
              <path
                d="M92.5 15.4167L112.746 30.1858L137.81 30.1396L145.506 53.9892L165.81 68.6812L158.021 92.5L165.81 116.319L145.506 131.011L137.81 154.86L112.746 154.814L92.5 169.583L72.2541 154.814L47.1905 154.86L39.4937 131.011L19.1899 116.319L26.9792 92.5L19.1899 68.6812L39.4937 53.9892L47.1905 30.1396L72.2541 30.1858L92.5 15.4167Z"
                fill="white"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M65.521 92.5L84.7918 111.771L123.333 73.2292"
                stroke="black"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
            <g mask="url(#mask0_4_75)">
              <path d="M0 0H185V185H0V0Z" fill="white" />
            </g>
          </svg>
          <h1 className="text-white text-center font-bold">
            Payment Successfully
          </h1>
        </div>
      </PaymentCard>
    </div>
  );
}
