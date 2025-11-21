'use client';

import { useState } from 'react';
import { CheckCircle, Crown, Loader2, CreditCard } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth.store';
import { useSubscription, useUpdateSubscription, useCreateCheckoutSession } from '@/lib/hooks/useSubscription';
import { PRICING_PLANS, SUBSCRIPTION_LIMITS } from '@/lib/constants';

export default function SubscriptionPage() {
  const user = useAuthStore((state) => state.user);
  const { data: subscription, isLoading } = useSubscription(user?.schoolId || '');
  const updateSubscription = useUpdateSubscription();
  const createCheckoutSession = useCreateCheckoutSession();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const currentPlan = subscription?.plan || 'free';
  const limits = SUBSCRIPTION_LIMITS[currentPlan as keyof typeof SUBSCRIPTION_LIMITS];

  const handleUpgrade = async (plan: string) => {
    try {
      // Create a checkout session with the backend
      const result = await createCheckoutSession.mutateAsync({
        schoolId: user?.schoolId || '',
        plan: plan,
      });
      
      // Redirect to the checkout page
      if (result.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      console.error('Failed to create checkout session:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="text-gray-600 dark:text-gray-400">Loading subscription details...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Subscription</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your subscription and billing
        </p>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Crown className="h-6 w-6" />
          <span className="text-sm font-semibold uppercase">Current Plan</span>
        </div>
        <h2 className="text-3xl font-bold mb-2 capitalize">{currentPlan}</h2>
        <p className="text-blue-100">
          You're currently on the {currentPlan} plan
        </p>
        {subscription?.status === 'active' && subscription?.endDate && (
          <p className="text-blue-100 text-sm mt-2">
            Next billing date: {new Date(subscription.endDate).toLocaleDateString()}
          </p>
        )}
      </div>

      {/* Current Plan Limits */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Plan Limits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Students</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {limits?.students === Infinity ? 'Unlimited' : limits?.students}
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Teachers</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {limits?.teachers === Infinity ? 'Unlimited' : limits?.teachers}
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Classes</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {limits?.classes === Infinity ? 'Unlimited' : limits?.classes}
            </p>
          </div>
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Analytics</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {limits?.analytics ? 'Enabled' : 'Disabled'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`bg-white dark:bg-gray-800 rounded-xl p-6 border-2 ${
              plan.name.toLowerCase() === currentPlan
                ? 'border-blue-600 ring-2 ring-blue-300 dark:ring-blue-700'
                : selectedPlan === plan.name
                ? 'border-blue-500 ring-2 ring-blue-300 dark:ring-blue-700'
                : 'border-gray-200 dark:border-gray-700'
            } relative`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                MOST POPULAR
              </div>
            )}
            {plan.name.toLowerCase() === currentPlan && (
              <div className="mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 dark:bg-blue-900/20 text-xs font-semibold rounded-full">
                  Current Plan
                </span>
              </div>
            )}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {plan.name}
            </h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">
                ${plan.price}
              </span>
              <span className="text-gray-600 dark:text-gray-400">/{plan.period}</span>
            </div>
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => plan.name.toLowerCase() !== currentPlan ? handleUpgrade(plan.name.toLowerCase()) : undefined}
              disabled={plan.name.toLowerCase() === currentPlan}
              className={`w-full py-3 px-4 rounded-lg font-semibold transition ${
                plan.name.toLowerCase() === currentPlan
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              } flex items-center justify-center gap-2`}
            >
              {createCheckoutSession.isPending && selectedPlan === plan.name ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : plan.name.toLowerCase() === currentPlan ? (
                'Current Plan'
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  {subscription?.plan === 'free' ? 'Upgrade Now' : 'Change Plan'}
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {subscription?.status === 'active' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Subscription Status</h3>
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
              <p className={`font-semibold ${
                subscription.status === 'active' 
                  ? 'text-green-600' 
                  : subscription.status === 'cancelled' 
                  ? 'text-yellow-600' 
                  : 'text-red-600'
              }`}>
                {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
              </p>
            </div>
            {subscription.startDate && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Start Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {new Date(subscription.startDate).toLocaleDateString()}
                </p>
              </div>
            )}
            {subscription.endDate && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">End Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {new Date(subscription.endDate).toLocaleDateString()}
                </p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Plan</p>
              <p className="font-semibold text-gray-900 dark:text-white capitalize">
                {subscription.plan}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
