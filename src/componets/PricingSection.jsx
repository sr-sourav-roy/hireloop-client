"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card } from "@heroui/react";
import {
  ArrowRight,
  ChartColumn,
  CrownDiamond,
  Plus,
  Thunderbolt,
} from "@gravity-ui/icons";

const YEARLY_DISCOUNT = 0.25; // 25% off

const BASIC_FEATURES = [
  "Daily AI match brief (top 5)",
  "Verified salary bands",
  "Company insight dashboards",
  "1-click apply, unlimited",
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    icon: CrownDiamond,
    price: 0,
    features: BASIC_FEATURES,
  },
  {
    id: "growth",
    name: "Growth",
    icon: ChartColumn,
    price: 17,
    features: BASIC_FEATURES,
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    icon: Thunderbolt,
    price: 99,
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
];

export default function PricingSection() {
  const router = useRouter();
  const [billing, setBilling] = useState("monthly");

  function getPrice(price) {
    if (billing === "monthly") return price;
    const discounted = price * (1 - YEARLY_DISCOUNT);
    return Number.isInteger(discounted) ? discounted : discounted.toFixed(2);
  }

  return (
    <section id="pricing" className="bg-[#07070d] px-4 py-28 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-white/70">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-indigo-500"
            />
            Pricing
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-indigo-500"
            />
          </p>

          <h2 className="mx-auto mt-4 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
            Pay for the leverage, not the listings
          </h2>
        </div>

        {/* Monthly / Yearly switch */}
        <div className="mx-auto mt-12 flex w-fit gap-1 rounded-full bg-white/10 p-1">
          {["monthly", "yearly"].map((option) => (
            <Button
              key={option}
              size="sm"
              variant="ghost"
              aria-pressed={billing === option}
              onPress={() => setBilling(option)}
              className={`rounded-full px-4 capitalize ${
                billing === option
                  ? "bg-white text-black hover:bg-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {option}
              {option === "yearly" && (
                <span className="rounded-full bg-fuchsia-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  25%
                </span>
              )}
            </Button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {PLANS.map(
            ({ id, name, icon: Icon, price, features, highlighted }) => (
              <Card
                key={id}
                className={`flex flex-col rounded-2xl border p-6 text-white transition duration-300 hover:-translate-y-2 hover:border-indigo-400/60 hover:shadow-[0_10px_40px_rgba(99,102,241,0.35)] ${
                  highlighted
                    ? "border-white/25 bg-white/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <Card.Header className="flex flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-white/10">
                      <Icon className="size-4" />
                    </span>
                    <Card.Title className="text-lg font-semibold text-white">
                      {name}
                    </Card.Title>
                  </div>

                  <p className="whitespace-nowrap">
                    <span className="text-3xl font-bold">
                      ${getPrice(price)}
                    </span>
                    <span className="text-xs text-white/60">/month</span>
                  </p>
                </Card.Header>

                <Card.Content className="mt-8 flex-1">
                  <p className="text-sm font-semibold">
                    Start building your insights hub:
                  </p>
                  <ul className="mt-4 space-y-4">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-white/75"
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded bg-white/10">
                          <Plus className="size-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card.Content>

                <Card.Footer className="mt-10">
                  <Button
                    fullWidth
                    onPress={() =>
                      router.push(`/signup?plan=${id}&billing=${billing}`)
                    }
                    className={`justify-between rounded-lg ${
                      highlighted
                        ? "bg-white text-black hover:bg-white/90"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    Choose This Plan
                    <ArrowRight className="size-4" />
                  </Button>
                </Card.Footer>
              </Card>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
