import { policies } from "@/lib/policies";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Policies() {
  return (
    <section id="policies" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Studio policies" />
        <div>
          {policies.map((policy) => {
            const panelId = `policy-panel-${policy.id}`;
            const buttonId = `policy-button-${policy.id}`;

            return (
              <details
                key={policy.id}
                name="studio-policies"
                className="policy-item border-b border-line"
              >
                <summary
                  id={buttonId}
                  className="policy-summary"
                  aria-controls={panelId}
                >
                  <span className="policy-num">{policy.number}</span>
                  <span className="flex-1 font-display text-lead text-ink">
                    {policy.title}
                  </span>
                  <span className="policy-toggle" aria-hidden="true" />
                </summary>
                <div id={panelId} className="policy-panel flex flex-col gap-2">
                  {policy.body.map((paragraph) => (
                    <p key={paragraph} className="text-body text-ink-soft">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
