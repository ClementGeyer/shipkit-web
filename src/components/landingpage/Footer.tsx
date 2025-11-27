"use client";
import Section from "@/components/landingpage/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer: React.FC = () => {
  return (
    <Section>
      <footer className="w-full flex justify-around">
        <div className="flex flex-col text-center">
          <p className="text-heading font-bold">ShipKit</p>
          <p className="text-body">A website builder for everyone</p>
        </div>
        <div className="flex flex-row gap-16">
          <div className="flex flex-col">
            <p className="text-xl font-bold">Solutions</p>
            <a className="text-body">Informations</a>
            <a className="text-body">Design</a>
            <a className="text-body">Components</a>
            <a className="text-body">Deploy</a>
          </div>
          <div className="flex flex-col">
            <p className="text-xl font-bold">Ressources</p>
            <a className="text-body">Documentation</a>
            <a className="text-body">Pricing</a>
            <a className="text-body">Changelog</a>
            <a className="text-body">Company</a>
          </div>
        </div>
        <div className=" flex flex-col gap-4">
          <div>
            <p className="text-heading font-bold">Keep me updated !</p>
            <p className="text-body">One mail a month - only product changes</p>
          </div>
          <div className="flex w-full max-w-sm items-center gap-2">
            <Input type="email" placeholder="Email" />
            <Button type="submit" variant="outline">
              Subscribe
            </Button>
          </div>
        </div>
      </footer>
    </Section>
  );
};

export default Footer;
