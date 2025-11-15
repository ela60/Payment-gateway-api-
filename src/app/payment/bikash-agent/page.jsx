import PaymentCard from "@/app/_component/card";
import PaymentForm from "@/app/_component/PaymentFrom";
import React from "react";

export default function bikashAgent() {

  return (
     <PaymentCard paymentName="Bikash" image="/bikashAgent.png">
      <PaymentForm paymentName="Bkash"></PaymentForm>
    </PaymentCard>
  );
}
