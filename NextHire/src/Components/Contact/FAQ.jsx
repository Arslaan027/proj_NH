import React from "react";

const FAQ = () => {
  return (
    <div>
      <section className="mt-16 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">
              How quickly can you help me find a job?
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              Our average placement time is 2-4 weeks, depending on your field
              and experience.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">
              Do you charge candidates for your services?
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              No, our services are completely free for job seekers. We’re paid
              by employers when we successfully place candidates.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">
              What industries do you specialize in?
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              We work across all major industries, with particular expertise in
              technology, healthcare, finance, and professional services.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">
              Can you help with remote job opportunities?
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              Absolutely! We have extensive experience placing candidates in
              remote, hybrid, and traditional office-based positions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
