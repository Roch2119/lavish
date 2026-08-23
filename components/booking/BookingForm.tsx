"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { formatBookingDate, formatPrice } from "@/lib/format";
import { timeWindows, todayInStudio, isOpenDay, closedDayMessage } from "@/lib/hours";
import {
  getProduct,
  getProductShade,
  productVariantLabel,
  products,
} from "@/lib/products";
import { bookableServices, getBookableService } from "@/lib/services";
import { site } from "@/lib/site";
import {
  fieldsFromUnknown,
  validateBooking,
  type BookingFields,
  type BookingIntent,
} from "@/lib/validate-booking";

type Status = "idle" | "submitting" | "success" | "error";

/** Focus order for the first invalid field — matches the visual order. */
const FIELD_ORDER = [
  "product",
  "shade",
  "service",
  "date",
  "timeWindow",
  "name",
  "mobile",
];

const COUNT_WORDS = [
  "No",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
];

function countLabel(count: number): string {
  return COUNT_WORDS[count] ?? String(count);
}

function AlertIcon() {
  return (
    <svg
      className="h-6 w-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5" />
      <path d="M12 16.5h.01" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-8 w-8 shrink-0 text-metal"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.75 2.75L16 9.5" />
    </svg>
  );
}

function FormAlert({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 border-l-4 border-metal bg-cream-deep p-4 text-metal"
    >
      <AlertIcon />
      <p className="text-small text-metal">{children}</p>
    </div>
  );
}

function SubmittedSummary({ fields }: { fields: BookingFields }) {
  const service = fields.service ? getBookableService(fields.service) : undefined;
  const product = fields.product ? getProduct(fields.product) : undefined;
  const shade = product ? getProductShade(product.id, fields.shade) : undefined;
  const timeWindow = timeWindows.find(
    (window) => window.id === fields.timeWindow,
  );

  const rows: { term: string; value: string }[] = [];
  if (product) {
    rows.push({
      term: productVariantLabel(product),
      value: `${product.name}${shade ? `, ${shade.code}` : ""} — ${formatPrice(product.price)}`,
    });
  } else if (service) {
    rows.push({
      term: "Service",
      value: `${service.name} — ${formatPrice(service.price)}`,
    });
  }
  if (fields.date) {
    rows.push({ term: "Date", value: formatBookingDate(fields.date) });
  }
  if (timeWindow) {
    rows.push({ term: "Time", value: timeWindow.label });
  }
  if (fields.name) {
    rows.push({ term: "Name", value: fields.name });
  }

  if (rows.length === 0) return null;

  return (
    <dl className="m-0 flex flex-col border-t border-line">
      {rows.map((row) => (
        <div
          key={row.term}
          className="flex flex-wrap items-baseline gap-x-4 border-b border-line py-3"
        >
          <dt className="text-caption uppercase tracking-wordmark text-ink-soft">
            {row.term}
          </dt>
          <dd className="m-0 flex-1 text-body text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BookingForm({
  intent = "appointment",
  initialStatus,
  initialProduct,
  initialShade,
  shade: controlledShade,
  shadeLabel,
  variantLabel: variantLabelProp,
  heading,
}: {
  intent?: BookingIntent;
  initialStatus?: Status;
  initialProduct?: string;
  initialShade?: string;
  shade?: string;
  shadeLabel?: string;
  variantLabel?: string;
  /** Section heading and lead, replaced wholesale by the success state. */
  heading?: ReactNode;
}) {
  const searchParams = useSearchParams();
  const reserve = searchParams.get("reserve") ?? initialProduct ?? "";
  const shadeFromUrl = searchParams.get("shade") ?? initialShade ?? "";
  const resolvedIntent: BookingIntent =
    intent === "product" || reserve ? "product" : "appointment";

  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>(initialStatus ?? "idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState<BookingFields | null>(null);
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

  const errorCount = Object.keys(errors).length;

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
    setAttempted(true);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      // Focusing scrolls the field into view and is what assistive tech expects.
      const firstInvalid = FIELD_ORDER.find((id) => nextErrors[id]);
      if (firstInvalid) {
        form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      }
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
      setSubmitted(fields);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex max-w-prose flex-col gap-6">
        <div className="flex items-center gap-4">
          <CheckIcon />
          <p className="font-display text-h3 text-ink">Request sent</p>
        </div>
        <p className="text-body text-ink-soft">
          I&apos;ll confirm on Instagram, usually the same day. Nothing is held
          until I reply.
        </p>
        {submitted ? <SubmittedSummary fields={submitted} /> : null}
        <div className="flex flex-wrap gap-4">
          <a
            className="btn"
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message {site.handle}
            <span className="sr-only"> (Instagram, opens in a new tab)</span>
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSubmitted(null);
              setErrors({});
              setAttempted(false);
              setStatus("idle");
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {heading}
      <form
        ref={formRef}
        action="/api/booking"
        method="POST"
        onSubmit={onSubmit}
        className="flex max-w-prose flex-col gap-6"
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

        {attempted && errorCount > 0 ? (
          <FormAlert>
            {countLabel(errorCount)} detail{errorCount === 1 ? "" : "s"} still
            needed before this can send.
          </FormAlert>
        ) : null}

        {status === "error" ? (
          <div className="flex flex-col gap-4">
            <FormAlert>
              The request did not go through. Check your connection and try
              again.
            </FormAlert>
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
    </>
  );
}
