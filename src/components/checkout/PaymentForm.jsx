import { Skeleton } from '@mui/material';
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import React from 'react'
import { useState } from 'react';

const PaymentForm = ({ clientSecret, totalPrice }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) {
            return;
        }

        const { error: submitError } = await elements.submit();

        const { error } = await stripe.confirmPayment({
            elements,
            clientSecret,
            confirmParams: {
                return_url: `${import.meta.env.VITE_FRONTEND_URL}/order-confirm`,
            },
        });

        if (error) {
            setErrorMessage(error.message);
            return false;
        }
    };

    const paymentElementOptions = {
        layout: "tabs",
    }

    const isLoading = !clientSecret || !stripe || !elements;

  return (
    <form
    onSubmit={handleSubmit}
    className="max-w-lg mx-auto bg-slate-900/90 border border-slate-700/80 rounded-xl p-6 shadow-xl space-y-5"
>
    <h2 className="text-xl font-semibold text-white mb-2">
        Payment Information
    </h2>

    {clientSecret && <PaymentElement options={paymentElementOptions} />}

    {errorMessage && (
        <div className="text-red-400 text-sm mt-2">{errorMessage}</div>
    )}

    <button
        disabled={!stripe || isLoading}
        className="w-full py-3 px-5 rounded-lg font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    >
        {!isLoading ? `Pay $${Number(totalPrice).toFixed(2)}` : "Processing..."}
    </button>
</form>
  )
}

export default PaymentForm