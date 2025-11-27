"use client";
import Section from "@/components/landingpage/Section";
import { Button } from "@/components/ui/button";

const CTA: React.FC = () => {
  return (
    <Section>
      <div className="text-center">
        <h2 className="text-heading font-bold mb-4">Ready to get started?</h2>
        <p className="text-body mb-6">
          Sign up today and launch your next project with ease using Shipkit.
        </p>
        <Button>Get Started</Button>
      </div>
    </Section>
  );
};

export default CTA;
