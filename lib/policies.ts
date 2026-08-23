export type Policy = {
  id: string;
  number: string;
  title: string;
  body: string;
  /** Internal flag — never surfaced to a customer deciding whether to book. */
  confirmed: false;
};

export const policies: Policy[] = [
  {
    id: "deposit",
    number: "01",
    title: "Deposit",
    body: "A $25 deposit is required to secure an appointment.",
    confirmed: false,
  },
  {
    id: "cancellation",
    number: "02",
    title: "Cancellation",
    body: "24 hours’ notice is required to cancel.",
    confirmed: false,
  },
  {
    id: "lateness",
    number: "03",
    title: "Lateness",
    body: "There is a 10-minute late grace.",
    confirmed: false,
  },
  {
    id: "no-shows",
    number: "04",
    title: "No-shows",
    body: "A 50% no-show fee applies.",
    confirmed: false,
  },
  {
    id: "aftercare",
    number: "05",
    title: "Aftercare",
    body: "[Awaiting client copy — aftercare instructions.]",
    confirmed: false,
  },
  {
    id: "fills",
    number: "06",
    title: "Fills",
    body: "[Awaiting client copy — what a fill is, and how often one is needed.]",
    confirmed: false,
  },
];
