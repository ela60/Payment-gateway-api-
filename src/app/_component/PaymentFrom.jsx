"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function PaymentForm({ paymentName }) {
  const colorClass = paymentName.toLowerCase() === "bkash" ? "text-[#01BABD] placeholder-[#01BABD]" : "text-[#E51A32] placeholder-[#E51A32]";
  const [personalNumber, setPersonalNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [amount, setAmount] = useState(() => Cookies.get("depositAmount") || "");
  const [screenshot, setScreenshot] = useState(null);
    // const [email, setEmail] = useState("");
    // const [orderId, setOrderId] = useState("");
    // const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFileChange = (e) => {
    setScreenshot(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("provider", paymentName.toLowerCase() + "_agent");
    formData.append("amount", amount);
    formData.append("currency", "BDT");
    formData.append("provider_transaction_id", trxId);
    formData.append("provider_account_number", personalNumber);
    formData.append("customer_email", "ismail@gmail.com");
    formData.append("customer_phone", "01717171717");
    formData.append("order_id", "1234567890");
    if (screenshot) {
      formData.append("screenshot", screenshot);
    }
    try {
      const res = await fetch("http://localhost:8000/api/payment-by-agent/create", {
        method: "POST",
        headers: {
          "X-API-Key": "pk_603fdeade3c410ec6483859bace5616cc55f9bc38cc4fbbf04f6fc413dbb2c57",
          "X-API-SECRET": "sk_cd792b3726c26d7e45dc53f45edea522a49a2ef795a340686d551f72db223d81"
        },
        body: formData,
      });
      if (res.ok) {
        router.push(`/payment/${paymentName.toLowerCase()}-success`);
      } else {
        alert("Payment failed. Please try again.");
      }
    } catch (err) {
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
      {/* Personal Number */}
      <input
        type="text"
        placeholder={`${paymentName} personal number`}
        className={`md:w-90 w-72 mx-auto h-10 px-4 text-base rounded-lg bg-white text-gray-700 ${colorClass}`}
        required
        value={personalNumber}
        onChange={e => setPersonalNumber(e.target.value)}
      />

      {/* Trx ID Number */}
      <input
        type="text"
        placeholder="Trx ID Number"
        className={`md:w-90 w-72 mx-auto h-10 px-4 text-base rounded-lg bg-white text-gray-700 ${colorClass}`}
        required
        value={trxId}
        onChange={e => setTrxId(e.target.value)}
      />

      {/* Amount */}
      <input
        type="text"
        disabled
        placeholder="Amount"
        className={`md:w-90 w-72 mx-auto h-10 px-4 text-base rounded-lg bg-white text-gray-700 ${colorClass}`}
        required
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      {/* Email */}
      {/* <input
        type="email"
        placeholder="Customer Email"
        className={`md:w-90 w-72 mx-auto h-10 px-4 text-base rounded-lg bg-white text-gray-700 ${colorClass}`}
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
      /> */}

      {/* Phone */}
      {/* <input
        type="text"
        placeholder="Customer Phone"
        className={`md:w-90 w-72 mx-auto h-10 px-4 text-base rounded-lg bg-white text-gray-700 ${colorClass}`}
        required
        value={phone}
        onChange={e => setPhone(e.target.value)}
      /> */}

      {/* Order ID */}
      {/* <input
        type="text"
        placeholder="Order ID"
        className={`md:w-90 w-72 mx-auto h-10 px-4 text-base rounded-lg bg-white text-gray-700 ${colorClass}`}
        required
        value={orderId}
        onChange={e => setOrderId(e.target.value)}
      /> */}

      <label htmlFor="screenshot-upload" className="block cursor-pointer">
        {/* Hidden file input */}
        <input
          id="screenshot-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Visible upload UI */}
        <div className={`flex items-center justify-between md:w-90 w-72 mx-auto h-10 px-4 rounded-lg bg-white ${colorClass}`}>
          <span>Screenshot</span>
          <span>{screenshot ? screenshot.name : "Click to browse"}</span>
        </div>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className={`px-4 py-3 md:w-90 w-72 bg-white rounded-xl cursor-pointer ${colorClass}`}
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}