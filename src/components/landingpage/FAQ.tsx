"use client";
import Section from "@/components/preview/Section";

interface FAQItem {
  question: string;
  answer: string;
}

const faq = {
  items: [
    {
      question: "What is Shipkit?",
      answer:
        "Shipkit is a Next.js SaaS boilerplate designed to help you quickly turn your ideas into live applications with minimal setup.",
    },
    {
      question: "What is Shipkit?",
      answer:
        "Shipkit is a Next.js SaaS boilerplate designed to help you quickly turn your ideas into live applications with minimal setup.",
    },
    {
      question: "What is Shipkit?",
      answer:
        "Shipkit is a Next.js SaaS boilerplate designed to help you quickly turn your ideas into live applications with minimal setup.",
    },
    {
      question: "What is Shipkit?",
      answer:
        "Shipkit is a Next.js SaaS boilerplate designed to help you quickly turn your ideas into live applications with minimal setup.",
    },
    {
      question: "What is Shipkit?",
      answer:
        "Shipkit is a Next.js SaaS boilerplate designed to help you quickly turn your ideas into live applications with minimal setup.",
    },
  ] as FAQItem[],
};

const FAQItem: React.FC<FAQItem> = ({ question, answer }) => {
  return (
    <div className="collapse border collapse-arrow rounded-custom">
      <input type="radio" name="my-accordion-1" />
      <div className="text-body collapse-title font-semibold">{question}</div>
      <div className="text-body collapse-content">{answer}</div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <Section className="flex flex-col items-center">
      <h1 className="text-heading text-center font-bold mb-title">
        Frequently Asked Questions
      </h1>
      <div className="flex flex-col gap-element w-2/3">
        {faq.items.map((item, index) => (
          <FAQItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
    </Section>
  );
};

export default FAQ;
