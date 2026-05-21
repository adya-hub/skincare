import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID || "";
const authToken = process.env.TWILIO_AUTH_TOKEN || "";
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER || "";

const client = twilio(accountSid, authToken);

interface SendSMSArgs {
  to: string;
  body: string;
}

export const sendSMS = async ({ to, body }: SendSMSArgs) => {
  try {
    const message = await client.messages.create({
      body,
      from: twilioPhoneNumber,
      to,
    });
    return message;
  } catch (error) {
    console.error("Twilio sendSMS error:", error);
    throw error;
  }
};

export default client;
