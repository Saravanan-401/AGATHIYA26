import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FaqAccordion({ openFaq, toggleFaq }) {
  const faqs = [
    {
      q: 'Is my donation tax-deductible?',
      a: 'Yes, most donations are eligible for a 50% tax exemption under Section 80G of the Income Tax Act. A receipt with an 80G validation hash will be sent directly to your registered email address.'
    },
    {
      q: 'How does Razorpay checkout function on this site?',
      a: 'When you click "Donate Now", we send your details to our server api to initiate a secure transaction ID with Razorpay. The Checkout SDK then opens their overlay widget where you can pay via UPI, Card, NetBanking, or Wallet.'
    },
    {
      q: 'How is payment signature verified?',
      a: 'To prevent tampering, Razorpay returns a unique payment hash signature. Our server uses your private key to run an HMAC SHA256 hashing check on that transaction, ensuring it is authentic before marking it successful.'
    },
    {
      q: 'Are there any platform fees?',
      a: 'We charge a 0% platform fee. 100% of your donation (excluding minor standard PG gateway charges) goes directly towards the targeted cause.'
    }
  ];

  return (
    <section id="faq" className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Everything you need to know about payments, signatures, and tax benefits.</p>

        <div className="faqContainer">
          {faqs.map((faq, index) => (
            <div key={index} className="faqItem">
              <button className="faqHeader" onClick={() => toggleFaq(index)}>
                <span>{faq.q}</span>
                {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openFaq === index && (
                <div className="faqContent">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
