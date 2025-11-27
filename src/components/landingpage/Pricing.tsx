"use client";
import React, { useState } from "react";
import Section from "@/components/landingpage/Section";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

const Pricing: React.FC = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <Section>
      <h1 className="mb-title text-center text-heading font-bold">Pricing</h1>

      <div className="flex flex-row justify-center items-center mb-title gap-2">
        <p className="text-body">Monthly</p>
        <Switch onCheckedChange={() => setYearly(!yearly)}></Switch>
        <p className="text-body">Yearly</p>
      </div>

      <div className="flex justify-center gap-element items-stretch w-full">
        <Card className="max-w-sm w-full flex flex-col justify-between p-6">
          <CardHeader>
            <CardTitle className="text-heading">Free plan</CardTitle>
            <CardDescription>For regular people</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-2">
            <p className="text-body">Feature</p>
            <p className="text-body">Feature</p>
            <p className="text-body">Feature</p>
            <p className="text-body">Feature</p>
          </CardContent>

          <CardFooter className="flex flex-col gap-element mt-auto">
            <p className="text-heading">
              <b>$0</b> <span className="text-body">/ Month</span>
            </p>
            <Button variant="outline">Get Started</Button>
          </CardFooter>
        </Card>

        <Card className="max-w-sm w-full scale-105 border border-primary shadow-xl flex flex-col justify-between p-6">
          <CardHeader>
            <CardTitle className="text-heading">Starter plan</CardTitle>
            <CardDescription>For advanced developers</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-2">
            <p className="text-body">Feature</p>
            <p className="text-body">Feature</p>
            <p className="text-body">Feature</p>
          </CardContent>

          <CardFooter className="flex flex-col gap-element mt-auto">
            <p className="text-heading">
              <b>{yearly ? "$100" : "$10"}</b>{" "}
              <span className="text-body">/ Month</span>
            </p>
            <Button>Get Started</Button>
          </CardFooter>
        </Card>
      </div>
    </Section>
  );
};

export default Pricing;
