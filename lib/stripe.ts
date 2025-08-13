import Stripe from "stripe";
//not h=this !!
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
