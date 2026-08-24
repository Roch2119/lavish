export type Policy = {
  id: string;
  number: string;
  title: string;
  body: string[];
  /** Internal flag — never surfaced to a customer deciding whether to book. */
  confirmed: boolean;
};

export const policies: Policy[] = [
  {
    id: "deposit",
    number: "01",
    title: "Deposit",
    body: [
      "A $25 non-refundable deposit is required to secure an appointment.",
      "The deposit goes toward the service.",
      "The appointment is confirmed once the deposit is received.",
    ],
    confirmed: true,
  },
  {
    id: "rescheduling",
    number: "02",
    title: "Rescheduling",
    body: [
      "Please give at least 24 hours’ notice to reschedule.",
      "A reschedule with less than 24 hours’ notice needs a new deposit.",
    ],
    confirmed: true,
  },
  {
    id: "lateness",
    number: "03",
    title: "Lateness",
    body: [
      "Please arrive on time.",
      "If you are more than 10 minutes late, the appointment may be rescheduled.",
      "A late arrival may mean a shorter service, to keep the next client on time.",
    ],
    confirmed: true,
  },
  {
    id: "cancellations",
    number: "04",
    title: "Cancellations",
    body: [
      "A cancellation with less than 24 hours’ notice is charged 50% of the service.",
      "A no-show is charged 50% of the service.",
    ],
    confirmed: true,
  },
  {
    id: "arrival",
    number: "05",
    title: "Arrival",
    body: [
      "Please arrive on time and ready for the service.",
      "Tell me about any allergies or sensitivities before the appointment.",
    ],
    confirmed: true,
  },
  {
    id: "general",
    number: "06",
    title: "General",
    body: [
      "Results vary from person to person.",
      "Booking means you agree to these policies.",
      "Services are for enhancement only.",
    ],
    confirmed: true,
  },
];
