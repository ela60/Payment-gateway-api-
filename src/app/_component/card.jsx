import Image from "next/image";
import React from "react";

export default function PaymentCard({ image, children, paymentName="default" }) {
  
  const bgColor =
    paymentName?.toLowerCase() === "bikash"
      ? "#01BABD"
      : paymentName?.toLowerCase() === "default"
      ? "#20524778"
      : "#E51A32";

  return (
    <div className="flex flex-col items-center justify-center bg-white mt-24">
      <div className="absolute md:top-10 top-8 md:px-10 md:py-5 px-3 py-3 rounded-b-full bg-white">
        <Image
          src={image}
          alt="Step 2"
          width={150}
          height={150}
          className="rounded-full"
        />
      </div>
      <div className={`md:px-24 px-3 pt-40 pb-20 rounded-xl`} style={{ backgroundColor: bgColor }}>
        {children}
      </div>
    </div>
  );
}