import { MerchantConfigProvider } from "./MerchantConfigContext";

export default function PaymentLayout({ children }) {
  return (
    <MerchantConfigProvider>
      {children}
    </MerchantConfigProvider>
  );
}
