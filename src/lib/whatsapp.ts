import type { CartItem } from "@/types/menu";
import type { CustomerInfo } from "@/types/customer";
import { ORDER_TYPE_OPTIONS, PAYMENT_OPTIONS } from "@/types/customer";
import { formatFullAddress } from "@/lib/customer-storage";
import { formatPrice, getCartLineTotal } from "./menu";

// The venue's WhatsApp number and trading name are deployment configuration.
// Hardcoding them published a third party's contact details in a public repo.
// Both must be set on the host or orders will not reach anyone: see .env.example.
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const VENUE_NAME = process.env.NEXT_PUBLIC_VENUE_NAME ?? "";

function getOrderTypeLabel(orderType: CustomerInfo["orderType"]) {
  return (
    ORDER_TYPE_OPTIONS.find((option) => option.id === orderType)?.label ??
    orderType
  );
}

function getPaymentLabel(method: CustomerInfo["paymentMethod"]) {
  return PAYMENT_OPTIONS.find((option) => option.id === method)?.label ?? method;
}

export function buildWhatsAppUrl(items: CartItem[], customer: CustomerInfo) {
  const lines = items.flatMap((item) => {
    const itemLine = `• ${item.product.name} x${item.quantity} — ${formatPrice(item.product.price * item.quantity)}`;
    const extraLines = item.extras.map((extra) => {
      const extraTotal =
        extra.product.price * extra.quantity * item.quantity;
      const perUnit = item.quantity > 1 ? ` (${extra.quantity} em cada)` : "";
      return `   + ${extra.product.name} x${extra.quantity}${perUnit} — ${formatPrice(extraTotal)}`;
    });

    return extraLines.length > 0 ? [itemLine, ...extraLines] : [itemLine];
  });

  const total = items.reduce((sum, item) => sum + getCartLineTotal(item), 0);

  const deliveryLines =
    customer.orderType === "delivery"
      ? [
          `Endereço:`,
          formatFullAddress(customer),
        ]
      : [];

  const notesLine =
    customer.notes.trim().length > 0
      ? [`Observações: ${customer.notes.trim()}`]
      : [];

  const paymentLine =
    customer.orderType === "delivery" && customer.paymentMethod
      ? [`Pagamento: ${getPaymentLabel(customer.paymentMethod)}`]
      : [];

  const message = [
    "Olá! Gostaria de fazer um pedido:",
    "",
    "*Itens:*",
    ...lines,
    "",
    `*Total: ${formatPrice(total)}*`,
    "",
    `*${customer.orderType === "pickup" ? "Dados para retirada" : "Dados para entrega"}:*`,
    `Tipo: ${getOrderTypeLabel(customer.orderType)}`,
    `Nome: ${customer.name.trim()}`,
    ...deliveryLines,
    ...paymentLine,
    ...notesLine,
    "",
    VENUE_NAME
      ? `Pedido feito pelo cardápio ${VENUE_NAME}.`
      : "Pedido feito pelo cardápio digital.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_PHONE_DISPLAY = process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "";
