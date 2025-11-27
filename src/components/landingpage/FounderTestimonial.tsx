"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Section from "@/components/landingpage/Section";

const FounderTestimonial: React.FC = () => {
  return (
    <Section className="w-full flex justify-center py-16">
      <div className="max-w-2xl">
        <h2 className="text-heading font-bold mb-6">A word from the founder</h2>

        <div className="flex flex-row gap-3 mb-4">
          <Avatar className="h-12 w-12 rounded-md">
            <AvatarImage src="/founder.jpg" alt="Clément G." />
            <AvatarFallback>CG</AvatarFallback>
          </Avatar>

          <p className="text-heading font-bold">Clément G.</p>
        </div>

        <p className="text-body leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et
          efficitur nulla. Suspendisse porta, sem gravida dignissim condimentum,
          metus est auctor turpis. Aliquam rutrum sed tortor a ultricies.
        </p>
      </div>
    </Section>
  );
};

export default FounderTestimonial;
