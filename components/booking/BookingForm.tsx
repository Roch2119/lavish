"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { timeWindows, todayInStudio, isOpenDay, closedDayMessage } from "@/lib/hours";
import {
  getProduct,
  productVariantLabel,
  products,
} from "@/lib/products";
import { bookableServices } from "@/lib/services";
import {
  fieldsFromUnknown,
  validateBooking,
  type BookingIntent,
} from "@/lib/validate-booking";

type Status = "idle" | "submitting" | "success" | "error";

export function BookingForm({
  intent = "appointment",
  initialStatus,
  initialProduct,
  initialShade,
  shade: controlledShade,
  shadeLabel,
  variantLabel: variantLabelProp,
}: {
  intent?: BookingIntent;
  initialStatus?: Status;
  initialProduct?: string;
  initialShade?: string;
  shade?: string;
  shadeLabel?: string;
  variantLabel?: string;
}) {
  const searchParams = useSearchParams();
  const reserve = searchParams.get("reserve") ?? initialProduct ?? "";
  const shadeFromUrl = searchParams.get("shade") ?? initialShade ?? "";
  const resolvedIntent: BookingIntent =
    intent === "product" || reserve ? "product" : "appointment";

  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>(initialStatus ?? "idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedProduct, setSelectedProduct] = useState(reserve);
  const [localShade, setLocalShade] = useState(shadeFromUrl);
  const minDate = todayInStudio();

  useEffect(() => {
    formRef.current?.setAttribute("novalidate", "");
  }, []);

  const product = selectedProduct ? getProduct(selectedProduct) : undefined;
  const productShades = product?.shades ?? [];
  const shadeIsControlled = controlledShade !== undefined;
  const selectedShade = shadeIsControlled ? controlledShade : localShade;
  const variantLabel =
    variantLabelProp ?? (product ? productVariantLabel(product) : "Shade");

  function fieldError(id: string) {
    const message = errors[id];
    if (!message) return null;
    return (
      <p id={`${id}-error`} role="alert" className="field-error">
        {message}
      </p>
    );
  }

  function describedBy(id: string) {
    return errors[id] ? `${id}-error` : undefined;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const fields = fieldsFromUnknown(data);
    const nextErrors = validateBooking(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fields),
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error("Request failed");
      }
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="text-lead text-ink">
        Request sent. I&apos;ll confirm on Instagram.
      </p>
    );
  }

  return (
    <form
      ref={formRef}
      action="/api/booking"
      method="POST"
      onSubmit={onSubmit}
      className="flex max-w-page flex-col gap-6"
    >
      <input type="hidden" name="intent" value={resolvedIntent} />

      {resolvedIntent === "product" ? (
        <>
          {initialProduct ? (
            <>
              <input type="hidden" name="product" value={initialProduct} />
              {productShades.length > 0 ? (
                <input type="hidden" name="shade" value={selectedShade} />
              ) : null}
              <p className="text-body text-ink">
                Reserving{" "}
                <span className="font-medium">
                  {`${product?.name ?? "product"}${
                    shadeLabel
                      ? `, ${variantLabel.toLowerCase()} ${shadeLabel}`
                      : ""
                  }`}
                </span>
              </p>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="product" className="field-label">
                  Product
                </label>
                <select
                  id="product"
                  name="product"
                  className="field"
                  required
                  value={selectedProduct}
                  onChange={(event) => {
                    const nextId = event.target.value;
                    setSelectedProduct(nextId);
                    const next = getProduct(nextId);
                    setLocalShade(next?.shades?.[0]?.id ?? "");
                    setErrors((current) => {
                      const nextErrors = { ...current };
                      delete nextErrors.product;
                      delete nextErrors.shade;
                      return nextErrors;
                    });
                  }}
                  aria-invalid={Boolean(errors.product)}
                  aria-describedby={describedBy("product")}
                >
                  <option value="">Choose a product</option>
                  {products.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                {fieldError("product")}
              </div>

              {productShades.length > 0 ? (
                <div>
                  <label htmlFor="shade" className="field-label">
                    {variantLabel}
                  </label>
                  <select
                    id="shade"
                    name="shade"
                    className="field"
                    required
                    value={selectedShade}
                    onChange={(event) => {
                      setLocalShade(event.target.value);
                      setErrors((current) => {
                        const nextErrors = { ...current };
                        delete nextErrors.shade;
                        return nextErrors;
                      });
                    }}
                    aria-invalid={Boolean(errors.shade)}
                    aria-describedby={describedBy("shade")}
                  >
                    <option value="">
                      Choose a {variantLabel.toLowerCase()}
                    </option>
                    {productShades.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.code}
                      </option>
                    ))}
                  </select>
                  {fieldError("shade")}
                </div>
              ) : null}
            </>
          )}
          {productShades.length > 0 && errors.shade ? fieldError("shade") : null}
        </>
      ) : (
        <div>
          <label htmlFor="service" className="field-label">
            Service
          </label>
          <select
            id="service"
            name="service"
            className="field"
            required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
          >
            <option value="">Choose a service</option>
            {bookableServices.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </div>
      )}

      <div>
        <label htmlFor="date" className="field-label">
          Preferred date
        </label>
        <input
          id="date"
          name="date"
          type="date"
          min={minDate}
          className="field"
          required
          aria-invalid={Boolean(errors.date)}
          aria-describedby={describedBy("date")}
          onChange={(event) => {
            const value = event.target.value;
            if (value && !isOpenDay(value)) {
              setErrors((current) => ({ ...current, date: closedDayMessage() }));
            } else {
              setErrors((current) => {
                const next = { ...current };
                delete next.date;
                return next;
              });
            }
          }}
        />
        {fieldError("date")}
      </div>

      <div>
        <label htmlFor="timeWindow" className="field-label">
          Preferred time of day
        </label>
        <select
          id="timeWindow"
          name="timeWindow"
          className="field"
          required
          aria-invalid={Boolean(errors.timeWindow)}
          aria-describedby={describedBy("timeWindow")}
        >
          <option value="">Morning or afternoon</option>
          {timeWindows.map((window) => (
            <option key={window.id} value={window.id}>
              {window.label}
            </option>
          ))}
        </select>
        {fieldError("timeWindow")}
      </div>

      <div>
        <label htmlFor="name" className="field-label">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className="field"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name")}
        />
        {fieldError("name")}
      </div>

      <div>
        <label htmlFor="mobile" className="field-label">
          Mobile
        </label>
        <input
          id="mobile"
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className="field"
          required
          aria-invalid={Boolean(errors.mobile)}
          aria-describedby={describedBy("mobile")}
        />
        {fieldError("mobile")}
      </div>

      <div>
        <label htmlFor="instagram" className="field-label">
          Instagram handle (optional)
        </label>
        <input
          id="instagram"
          name="instagram"
          type="text"
          autoComplete="username"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="note" className="field-label">
          Note (optional)
        </label>
        <textarea id="note" name="note" className="field" rows={4} />
      </div>

      {status === "error" ? (
        <div className="flex flex-col gap-4">
          <p role="alert" className="field-error">
            The request did not go through. Check your connection and try again.
          </p>
          <button type="submit" className="btn">
            Try again
          </button>
        </div>
      ) : (
        <button type="submit" className="btn" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send request"}
        </button>
      )}
    </form>
  );
}
