import { Alert, AlertTitle, Skeleton } from '@mui/material'
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PaymentForm from './PaymentForm';
import { createStripePaymentSecret } from '../../store/actions';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const StripePayment = () => {
  const dispatch = useDispatch();
  const { clientSecret } = useSelector((state) => state.auth);
  const { totalPrice } = useSelector((state) => state.carts);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const { user, selectedUserCheckoutAddress } = useSelector((state) => state.auth);

const appearance = {
    theme: "night",
    variables: {
        colorPrimary: "#f59e0b",          // Amber focus ring & active tab
        colorBackground: "#1e293b",       // Slate-800 input background
        colorText: "#f8fafc",             // Crisp white labels & text
        colorTextSecondary: "#cbd5e1",    // Slate-300 helper text
        colorTextPlaceholder: "#94a3b8",  // Slate-400 placeholders
        colorDanger: "#ef4444",
        borderRadius: "8px",
        spacingUnit: "4px",
    },
    rules: {
        ".Label": {
            color: "#e2e8f0",
            fontWeight: "500",
            marginBottom: "6px",
        },
        ".Input": {
            border: "1px solid #334155",
            boxShadow: "none",
        },
        ".Input:focus": {
            border: "1px solid #f59e0b",
            boxShadow: "0 0 0 1px #f59e0b",
        },
        ".Tab": {
            backgroundColor: "#1e293b",
            border: "1px solid #334155",
            color: "#cbd5e1",
        },
        ".Tab--selected": {
            backgroundColor: "#0f172a",
            borderColor: "#f59e0b",
            color: "#f59e0b",
        },
    },
};


  useEffect(() => {
    if (!clientSecret) {
    const sendData = {
      amount: Number(totalPrice) * 100,
      currency: "usd",
      email: user.email,
      name: `${user.username}`,
      address: selectedUserCheckoutAddress,
      description: `Order for ${user.email}`,
      metadata: {
        test: "1"
      }
    };
      dispatch(createStripePaymentSecret(sendData));
    }
  }, [clientSecret]);

  if (isLoading) {
    return (
      <div className='max-w-lg mx-auto'>
        <Skeleton />
      </div>
    )
  }


  return (
    <>
      {clientSecret && (
    <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
    <PaymentForm clientSecret={clientSecret} totalPrice={totalPrice} />
</Elements>
      )}
    </>
  )
}

export default StripePayment