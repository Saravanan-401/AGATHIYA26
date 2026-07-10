import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FaqAccordion({ faqs = [], openFaq, toggleFaq }) {
  return (
    <section id="faq" className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Everything you need to know about payments, signatures, and tax benefits.</p>

        <div className="faqContainer">
          {faqs.map((faq, index) => (
            <div key={index} className="faqItem">
              <button className="faqHeader" onClick={() => toggleFaq(index)}>
                <span>{faq.question}</span>
                {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openFaq === index && (
                <div className="faqContent">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
