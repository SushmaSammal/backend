import { Router } from "express";
import authMiddleware from "../../midilware/authmidileware.js";
import renewalPaymentApi from "../../payment-gateway/renewalPaymentApi.js";


const paymentRouter = Router();

paymentRouter.post("/create-checkout-session",renewalPaymentApi);

export default paymentRouter;
