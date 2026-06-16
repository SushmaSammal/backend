import stripe from "../Config/stripe.js";

const renewalPaymentApi = async (req, res) => {
  try {
    const { studentId, studentName, email, contact, renewalPlan, amount } =
      req.body;

    // Validation

























    
    // if (
    //   !studentId ||
    //   !studentName ||
    //   !email ||
    //   !contact ||
    //   !renewalPlan ||
    //   !amount
    // ) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "All fields are required",
    //   });
    // }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],

      line_items: [
        {
          price_data: {
            currency: "inr",

            product_data: {
              name: `Library Renewal (${renewalPlan})`,
            },

            unit_amount: amount * 100,
          },

          quantity: 1,
        },
      ],

      mode: "payment",

      success_url: `http://localhost:5173/success`,

      cancel_url: `http://localhost:5173/cancel`,
    });

    // Save Payment Record
    const payment = await Payment.create({
      studentId,
      studentName,
      email,
      contact,
      renewalPlan,
      amount,
      stripeSessionId: session.id,
      paymentStatus: "pending",
    });

    return res.status(200).json({
      success: true,
      message: "Payment session created",
      url: session.url,
      payment,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export default renewalPaymentApi;