import React from "react";

const TermsOfBusiness = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-gray-800 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Terms of Business
      </h1>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold mt-8">
          Section 1: Key Commercial Terms (Plain English)
        </h2>
        <p>
          This section provides a simple overview of how Next Hire Recruitment Ltd (“Next Hire”)
          works with its clients. It is binding when signed and must be read together with Annex A
          (Standard Terms of Business).
        </p>

        <h3 className="font-semibold mt-4">Permanent Placements</h3>
        <ul className="list-disc ml-6">
          <li>Up to or at minimum wage: 15% of annual gross remuneration (min £2,500)</li>
          <li>£18,000–£34,999: 20% of annual gross remuneration (min £2,500 applies)</li>
          <li>£35,000+: 25% of annual gross remuneration</li>
        </ul>
        <p>Example: Salary £30,000 + £5,000 guaranteed bonus = £35,000 → fee at 25% = £8,750.</p>

        <h3 className="font-semibold mt-4">Temporary/Contract Placements</h3>
        <p>
          Fees are negotiable but based on the same structure as permanent hires. Late payments
          revert to permanent placement fee plus statutory interest and recovery costs.
        </p>

        <h3 className="font-semibold mt-4">Payment Terms</h3>
        <p>
          Invoices due within 14 days. Late payments incur statutory interest (8% + BoE base rate).
        </p>

        <h3 className="font-semibold mt-4">Replacement Guarantee</h3>
        <p>
          If a candidate leaves within 5 weeks, Next Hire will conduct a one-time replacement search
          free of charge. No refunds apply.
        </p>

        <h3 className="font-semibold mt-4">Candidate Ownership</h3>
        <p>
          Any candidate introduced and hired within 12 months triggers a fee. “Introduction” means a
          CV, profile, or interview arranged by Next Hire.
        </p>

        <h3 className="font-semibold mt-4">Client Responsibilities</h3>
        <ul className="list-disc ml-6">
          <li>Provide accurate role information</li>
          <li>Ensure compliance with employment law and workplace safety</li>
          <li>Do not approach or employ Next Hire staff directly</li>
        </ul>

        <h3 className="font-semibold mt-4">Governing Law</h3>
        <p>England & Wales.</p>

        <h3 className="font-semibold mt-4">Acceptance of Terms</h3>
        <p>
          By signing, replying by email, or acting on an introduction, the Client confirms acceptance
          of these Terms and Annex A.
        </p>
      </section>

      <section className="mt-10 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-4">Annex A – Standard Terms of Business</h2>
        <p>
          These Terms govern the supply of staff by Next Hire Recruitment Ltd to clients. They
          incorporate statutory obligations under employment and data protection laws.
        </p>

        <ul className="list-disc ml-6 space-y-2 mt-2">
          <li>
            <strong>Fees & Notification:</strong> Client must notify Next Hire of offers and
            Engagements. Fees calculated on first-year remuneration.
          </li>
          <li>
            <strong>Payment:</strong> Due within 14 days. Late interest at 8% + BoE base. Failure to
            pay reverts discounts to full tariff.
          </li>
          <li>
            <strong>Replacement Guarantee:</strong> Valid for 5 weeks only if payment made on time.
            No refunds.
          </li>
          <li>
            <strong>Cancellation Fee:</strong> 50% of fee if offer accepted but start cancelled.
          </li>
          <li>
            <strong>Introductions:</strong> Confidential. Candidate ownership 12 months.
          </li>
          <li>
            <strong>Liability:</strong> Excludes indirect losses. Capped at fees paid.
          </li>
          <li>
            <strong>Law & Jurisdiction:</strong> England & Wales.
          </li>
        </ul>
      </section>
    </div>
  );
};

export default TermsOfBusiness;
