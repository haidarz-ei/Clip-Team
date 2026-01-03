import { useCreateSubscription, useMySubscription } from "@/hooks/use-subscriptions";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

const PLANS = [
  {
    name: "Basic",
    price: "$0",
    description: "For hobbyists starting out",
    features: ["5 downloads/month", "Standard license", "720p downloads"],
  },
  {
    name: "Plus",
    price: "$29",
    description: "For serious creators",
    features: ["50 downloads/month", "Commercial license", "1080p downloads", "Priority support"],
    popular: true,
  },
  {
    name: "Pro",
    price: "$99",
    description: "For professional agencies",
    features: ["Unlimited downloads", "Extended commercial license", "4K raw footage", "API access"],
  },
];

export default function Subscription() {
  const { data: currentSubscription } = useMySubscription();
  const createSubscription = useCreateSubscription();
  const { toast } = useToast();

  const handleSubscribe = async (plan: string) => {
    try {
      await createSubscription.mutateAsync({
        userId: 1, // This would normally come from context, but schema requires ID
        plan,
        status: "active",
        startDate: new Date(),
      });
      toast({
        title: "Success",
        description: `You have successfully upgraded to the ${plan} plan!`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update subscription.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold font-display mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-muted-foreground">Choose the plan that best fits your creative needs.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PLANS.map((plan) => {
          const isCurrent = currentSubscription?.plan === plan.name;
          return (
            <Card 
              key={plan.name} 
              className={`relative flex flex-col ${
                plan.popular 
                  ? "border-primary shadow-2xl shadow-primary/10 scale-105 z-10 bg-card" 
                  : "border-white/10 bg-card/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-bold rounded-full">
                  Most Popular
                </div>
              )}
              
              <CardHeader>
                <CardTitle className="text-2xl font-display">{plan.name}</CardTitle>
                <div className="mt-4 flex items-baseline text-white">
                  <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                  <span className="ml-1 text-muted-foreground">/month</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <Check className="w-5 h-5 mr-3 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Button 
                  className={`w-full h-12 font-bold ${
                    isCurrent 
                      ? "bg-white/10 text-muted-foreground cursor-default hover:bg-white/10" 
                      : plan.popular 
                        ? "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25" 
                        : "bg-white text-black hover:bg-white/90"
                  }`}
                  onClick={() => !isCurrent && handleSubscribe(plan.name)}
                  disabled={isCurrent || createSubscription.isPending}
                >
                  {isCurrent ? "Current Plan" : "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
