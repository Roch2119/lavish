import { todayInStudio, isOpenDay, closedDayMessage, timeWindows } from "@/lib/hours";
import { getProduct, getProductShade } from "@/lib/products";
import { getBookableService } from "@/lib/services";

export type BookingIntent = "appointment" | "product";

export type BookingFields = {
  intent: BookingIntent;
  service: string;
  product: string;
  shade: string;
  date: string;
  timeWindow: string;
  name: string;
  mobile: string;
  instagram: string;
  note: string;
};

export function fieldsFromUnknown(input: Record<string, unknown>): BookingFields {
  const read = (key: string) => {
    const value = input[key];
    return typeof value === "string" ? value.trim() : "";
  };

  return {
    intent: read("intent") === "product" ? "product" : "appointment",
    service: read("service"),
    product: read("product"),
    shade: read("shade").toLowerCase(),
    date: read("date"),
    timeWindow: read("timeWindow"),
    name: read("name"),
    mobile: read("mobile"),
    instagram: read("instagram").replace(/^@/, ""),
    note: read("note"),
  };
}

export function validateBooking(fields: BookingFields): Record<string, string> {
  const errors: Record<string, string> = {};
  const today = todayInStudio();

  if (fields.intent === "product") {
    const product = fields.product ? getProduct(fields.product) : undefined;
    if (!product) {
      errors.product = "Choose a product to reserve.";
    } else if (product.shades?.length) {
      if (!fields.shade || !getProductShade(product.id, fields.shade)) {
        const label = (product.variantLabel ?? "Shade").toLowerCase();
        errors.shade = `Choose a ${label}.`;
      }
    }
  } else if (!fields.service || !getBookableService(fields.service)) {
    errors.service = "Choose a service.";
  }

  if (!fields.date) {
    errors.date = "Choose a preferred date.";
  } else if (fields.date < today) {
    errors.date = "Choose today or a later date.";
  } else if (!isOpenDay(fields.date)) {
    errors.date = closedDayMessage();
  }

  const validWindow = timeWindows.some((window) => window.id === fields.timeWindow);
  if (!fields.timeWindow || !validWindow) {
    errors.timeWindow = "Choose morning or afternoon.";
  }

  if (!fields.name) {
    errors.name = "Enter your name.";
  }

  const digits = fields.mobile.replace(/\D/g, "");
  if (!fields.mobile) {
    errors.mobile = "Enter a mobile number.";
  } else if (digits.length < 10) {
    errors.mobile = "Enter a mobile number with at least 10 digits.";
  }

  return errors;
}
