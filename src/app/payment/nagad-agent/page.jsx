import PaymentCard from "@/app/_component/card";
import PaymentForm from "@/app/_component/PaymentFrom";
import React from "react";

export default function nagadAgent() {
  return (
      <PaymentCard paymentName="Nagad" image="/nogotAgent.png">
        <PaymentForm paymentName="Nagad"></PaymentForm>
      </PaymentCard>
  );
}
