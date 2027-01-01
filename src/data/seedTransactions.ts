import type { Transaction } from '../types/transaction'

/** Real September 2026 spends (Gmail + Zoho + SMS-only EMIs). */
export const SEED_TRANSACTIONS: Transaction[] = 
[
  {
    "id": "icici-20260901-bbd3f31331",
    "datetime": "2026-09-01T13:10:09+05:30",
    "amount": 79.0,
    "merchant": "Amazon Utilities",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "bills_utilities",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a05befa46fcc282",
      "snippet": "INR 79.00 on Sep 01, 2026 at 13:10:09. Info: AMAZON UTILITIES"
    }
  },
  {
    "id": "hdfc-20260903-42af9c883d",
    "datetime": "2026-09-03T20:57:22+05:30",
    "amount": 5000.0,
    "merchant": "nandhianandhi27@okaxis",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.5000 UPI"
    }
  },
  {
    "id": "hdfc-20260904-337b37bb5e",
    "datetime": "2026-09-04T12:12:22+05:30",
    "amount": 590.0,
    "merchant": "paytm.s12drm2@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260904-f5df2fc36b",
    "datetime": "2026-09-04T12:42:00+05:30",
    "amount": 49.0,
    "merchant": "2415147695362-01@jiopay",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260905-d4cff9ea49",
    "datetime": "2026-09-05T00:52:10+05:30",
    "amount": 520.0,
    "merchant": "paytm.s1w3ry1@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260905-cff536133f",
    "datetime": "2026-09-05T20:57:17+05:30",
    "amount": 120.0,
    "merchant": "paytmqr28100505010119j9mf63500c@paytm",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "manual-emi-20260906-hdfc",
    "datetime": "2026-09-06T09:00:00+05:30",
    "amount": 23857.0,
    "merchant": "HDFC EMI",
    "bank": "HDFC",
    "paymentMethod": "emi",
    "category": "emi",
    "status": "posted",
    "source": {
      "provider": "sample",
      "subject": "Manual EMI (SMS-only / not in mail)",
      "snippet": "Recurring HDFC EMI on 6th"
    }
  },
  {
    "id": "hdfc-20260906-d414e7288c",
    "datetime": "2026-09-06T10:01:22+05:30",
    "amount": 973.0,
    "merchant": "Municipal Admin Billdesk",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "bills_utilities",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Commissionerate of Municipal Administration Billdesk"
    }
  },
  {
    "id": "hdfc-20260906-8885bba59b",
    "datetime": "2026-09-06T10:36:42+05:30",
    "amount": 9000.0,
    "merchant": "SUBRAMANIAM B",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-0efc476a01",
    "datetime": "2026-09-06T12:23:27+05:30",
    "amount": 110.0,
    "merchant": "q447835421@ybl",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-59c870f4f6",
    "datetime": "2026-09-06T12:30:11+05:30",
    "amount": 210.0,
    "merchant": "paytmqr6v61qz@ptys",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-e1e17ac257",
    "datetime": "2026-09-06T12:31:31+05:30",
    "amount": 35.0,
    "merchant": "qr.mangl@sib",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-2d9ff67a79",
    "datetime": "2026-09-06T19:46:38+05:30",
    "amount": 140.0,
    "merchant": "paytm.s1zmf60@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-e48b9a767f",
    "datetime": "2026-09-06T19:47:37+05:30",
    "amount": 20.0,
    "merchant": "q904691898@ybl",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-df87ec6dcb",
    "datetime": "2026-09-06T19:49:32+05:30",
    "amount": 60.0,
    "merchant": "paytm.s229gx7@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-f6e4ddbbab",
    "datetime": "2026-09-06T19:50:53+05:30",
    "amount": 20.0,
    "merchant": "paytm.s1u0akf@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-d381a4b6f8",
    "datetime": "2026-09-06T19:55:33+05:30",
    "amount": 280.0,
    "merchant": "bharatpe90727608122@yesbankltd",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-881e849430",
    "datetime": "2026-09-06T19:57:06+05:30",
    "amount": 10.0,
    "merchant": "gpay-12201100981@okbizaxis",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-63fc36d6ad",
    "datetime": "2026-09-06T19:58:55+05:30",
    "amount": 140.0,
    "merchant": "q870449752@ybl",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-3bab237ad9",
    "datetime": "2026-09-06T20:01:02+05:30",
    "amount": 50.0,
    "merchant": "7530097764@ptyes",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260906-2828024f43",
    "datetime": "2026-09-06T21:31:35+05:30",
    "amount": 1200.0,
    "merchant": "KARTHIK M",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "manual-emi-20260907-pratheba-hdfc",
    "datetime": "2026-09-07T09:00:00+05:30",
    "amount": 25408.0,
    "merchant": "Pratheba HDFC loan EMI",
    "bank": "HDFC",
    "paymentMethod": "emi",
    "category": "emi",
    "status": "posted",
    "source": {
      "provider": "manual",
      "subject": "SMS-only EMI (not in mail)",
      "snippet": "Pratheba HDFC loan EMI Rs.25408 on 7th"
    }
  },
  {
    "id": "icici-20260907-7590883bf6",
    "datetime": "2026-09-07T11:36:08+05:30",
    "amount": 450.0,
    "merchant": "Mother Hood",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a07a7a494d4a79a",
      "snippet": "INR 450.00 on Sep 07, 2026 at 11:36:08. Info: MOTHER HOOD"
    }
  },
  {
    "id": "hdfc-20260907-aa23172e7c",
    "datetime": "2026-09-07T12:31:29+05:30",
    "amount": 40.0,
    "merchant": "motherhood.41412820@hdfcbank",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "icici-20260907-9bd71b09ff",
    "datetime": "2026-09-07T21:41:42+05:30",
    "amount": 508.57,
    "merchant": "Zomato",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a07ca420a441076",
      "snippet": "INR 508.57 on Sep 07, 2026. Info: ZOMATO LIMITED"
    }
  },
  {
    "id": "hdfc-20260908-0cea9e98ca",
    "datetime": "2026-09-08T12:26:31+05:30",
    "amount": 60.0,
    "merchant": "vyapar.178423057907@hdfcbank",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "shopping",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260908-5fa219dee8",
    "datetime": "2026-09-08T20:40:51+05:30",
    "amount": 1650.0,
    "merchant": "Pooja Marketing",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "shopping",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "icici-20260909-8e97e103c7",
    "datetime": "2026-09-09T11:40:12+05:30",
    "amount": 1958.0,
    "merchant": "Saravana Stores Tex",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "shopping",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a084cac5f078f97",
      "snippet": "INR 1958.00 on Sep 09, 2026 at 11:40:12. Info: SARAVANA STORES TEX"
    }
  },
  {
    "id": "hdfc-20260909-e03ec31fd3",
    "datetime": "2026-09-09T19:41:13+05:30",
    "amount": 2000.0,
    "merchant": "TRUE CARE COLORZ",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "shopping",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260909-40d4d75d8e",
    "datetime": "2026-09-09T21:42:06+05:30",
    "amount": 240.0,
    "merchant": "paytm.s31ykwu@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260910-19a9f10b8d",
    "datetime": "2026-09-10T07:36:43+05:30",
    "amount": 3966.65,
    "merchant": "Acko General Insurance",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "bills_utilities",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "Account update / card debit",
      "snippet": "Acko General Insurance card ending 8946"
    }
  },
  {
    "id": "manual-emi-20260910-land-loan",
    "datetime": "2026-09-10T09:00:00+05:30",
    "amount": 9541.0,
    "merchant": "Land loan EMI",
    "bank": "HDFC",
    "paymentMethod": "emi",
    "category": "emi",
    "status": "posted",
    "source": {
      "provider": "sample",
      "subject": "Manual EMI (SMS-only / not in mail)",
      "snippet": "Home loan package: land loan"
    }
  },
  {
    "id": "manual-emi-20260910-home-loan",
    "datetime": "2026-09-10T09:01:00+05:30",
    "amount": 25497.0,
    "merchant": "Home loan EMI",
    "bank": "HDFC",
    "paymentMethod": "emi",
    "category": "emi",
    "status": "posted",
    "source": {
      "provider": "sample",
      "subject": "Manual EMI (SMS-only / not in mail)",
      "snippet": "Home loan package: home loan"
    }
  },
  {
    "id": "manual-emi-20260910-land-insurance",
    "datetime": "2026-09-10T09:02:00+05:30",
    "amount": 289.0,
    "merchant": "Land insurance loan EMI",
    "bank": "HDFC",
    "paymentMethod": "emi",
    "category": "emi",
    "status": "posted",
    "source": {
      "provider": "sample",
      "subject": "Manual EMI (SMS-only / not in mail)",
      "snippet": "Home loan package: land insurance loan"
    }
  },
  {
    "id": "manual-emi-20260910-home-insurance",
    "datetime": "2026-09-10T09:03:00+05:30",
    "amount": 877.0,
    "merchant": "Home insurance loan EMI",
    "bank": "HDFC",
    "paymentMethod": "emi",
    "category": "emi",
    "status": "posted",
    "source": {
      "provider": "sample",
      "subject": "Manual EMI (SMS-only / not in mail)",
      "snippet": "Home loan package: home insurance loan"
    }
  },
  {
    "id": "hdfc-20260910-c28acfc69d",
    "datetime": "2026-09-10T17:40:13+05:30",
    "amount": 761.5,
    "merchant": "2415147715361-01@jiopay",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "RuPay Credit Card UPI jiopay"
    }
  },
  {
    "id": "hdfc-20260912-2649319b6d",
    "datetime": "2026-09-12T00:46:00+05:30",
    "amount": 199.0,
    "merchant": "Netflix",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "leisure",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "VPA netflixupi.payu@hdfcbank Ref 104035384473"
    }
  },
  {
    "id": "hdfc-20260912-c8a080d756",
    "datetime": "2026-09-12T13:59:04+05:30",
    "amount": 1628.1,
    "merchant": "KM Petro Fuels",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "petrol_fuel",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "A payment was made using your Credit Card",
      "snippet": "Rs.1628.10 KM PETRO FUELS card 8946"
    }
  },
  {
    "id": "hdfc-20260912-65633bd5e2",
    "datetime": "2026-09-12T16:57:53+05:30",
    "amount": 603.0,
    "merchant": "Moondru Kambam Nellai",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "A payment was made using your Credit Card",
      "snippet": "Rs.603.00 MOONDRU KAMBAM NELLAI"
    }
  },
  {
    "id": "hdfc-20260912-4daee940d6",
    "datetime": "2026-09-12T19:15:56+05:30",
    "amount": 231.0,
    "merchant": "paytm.s18rid4@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Ref 129497537215"
    }
  },
  {
    "id": "hdfc-20260912-157f5fd8ef",
    "datetime": "2026-09-12T21:39:00+05:30",
    "amount": 245.0,
    "merchant": "paytm.s1lsmkq@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "prior Zoho scrape Sep 12 evening"
    }
  },
  {
    "id": "icici-20260913-b12d5222fe",
    "datetime": "2026-09-13T19:25:37+05:30",
    "amount": 1336.0,
    "merchant": "Hotel Sri Surya",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a09b134c0cdff54",
      "snippet": "INR 1336.00 on Sep 13, 2026 at 19:25:37. Info: HOTEL SRI SURYA"
    }
  },
  {
    "id": "hdfc-20260914-924b994191",
    "datetime": "2026-09-14T11:22:20+05:30",
    "amount": 289.0,
    "merchant": "NEW KEERTHI SUPER MARKET",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "groceries",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "VPA bhqr.1849286a@sib"
    }
  },
  {
    "id": "hdfc-20260914-1b4dcb4cb4",
    "datetime": "2026-09-14T12:38:06+05:30",
    "amount": 5000.0,
    "merchant": "Pushpa Gangadharan / sreebalajifurniture07@okicici",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "shopping",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260914-359047ac35",
    "datetime": "2026-09-14T13:17:50+05:30",
    "amount": 65.0,
    "merchant": "q088467670@ybl",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "icici-20260914-3506428220",
    "datetime": "2026-09-14T16:14:26+05:30",
    "amount": 3354.0,
    "merchant": "Amazon Pay",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "online_shopping",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a09f8564a27c9f0",
      "snippet": "INR 3354.00 on Sep 14, 2026 at 16:14:26. Info: AMAZON PAY IN E COMMERCE"
    }
  },
  {
    "id": "hdfc-20260914-834edbd6fa",
    "datetime": "2026-09-14T16:42:27+05:30",
    "amount": 1010.0,
    "merchant": "RAJKUMAR S",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "VPA rajkumarssd312@oksbi"
    }
  },
  {
    "id": "hdfc-20260914-c54100a44e",
    "datetime": "2026-09-14T17:17:24+05:30",
    "amount": 45.0,
    "merchant": "paytmqr6hbdsk@ptys",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260914-ee99d789da",
    "datetime": "2026-09-14T19:14:32+05:30",
    "amount": 45.0,
    "merchant": "paytm.s26lxnh@pty",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260914-f036f186c1",
    "datetime": "2026-09-14T19:19:04+05:30",
    "amount": 63.0,
    "merchant": "paytm-65934657@ptys",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "icici-20260915-2a8f12b45f",
    "datetime": "2026-09-15T14:07:10+05:30",
    "amount": 662.04,
    "merchant": "Zomato",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a0a437519293264",
      "snippet": "INR 662.04 on Sep 15, 2026 at 14:07:10. Info: ZOMATO"
    }
  },
  {
    "id": "hdfc-20260915-b9a161ebb9",
    "datetime": "2026-09-15T17:10:54+05:30",
    "amount": 5800.0,
    "merchant": "sreebalajifurniture07@okicici",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "shopping",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260915-5689ae783d",
    "datetime": "2026-09-15T20:06:36+05:30",
    "amount": 1409.0,
    "merchant": "gpay-11263900272@okbizaxis",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn"
    }
  },
  {
    "id": "hdfc-20260916-495810ef6d",
    "datetime": "2026-09-16T20:16:24+05:30",
    "amount": 700.0,
    "merchant": "Google Play Store",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "online_shopping",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "VPA playstore1.bd@axisbank"
    }
  },
  {
    "id": "hdfc-20260918-68e23eceb7",
    "datetime": "2026-09-18T08:14:40+05:30",
    "amount": 2.0,
    "merchant": "Airtel Autopay",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "bills_utilities",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.2.00 airtelautopay.payu@hdfcbank"
    }
  },
  {
    "id": "icici-20260918-84ebfbc149",
    "datetime": "2026-09-18T08:16:50+05:30",
    "amount": 941.64,
    "merchant": "Bharti Airtel",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "bills_utilities",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a0b2691d7762350",
      "snippet": "INR 941.64 on Sep 18, 2026 at 08:16:50. Info: BHARTI AIRTEL LIMITED"
    }
  },
  {
    "id": "hdfc-20260918-912641c654",
    "datetime": "2026-09-18T16:28:05+05:30",
    "amount": 2.0,
    "merchant": "pradeepab35-1@okhdfcbank",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.2.00 debited to pradeepab35-1@okhdfcbank (MARISELVAM P) on 18-09-26"
    }
  },
  {
    "id": "hdfc-20260919-27cb2f64bd",
    "datetime": "2026-09-19T01:11:06+05:30",
    "amount": 115.0,
    "merchant": "q396830381@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.115.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q396830381@ybl Date: 19-09-26 UPI Transaction Reference Number: 129846440529",
      "ref": "129846440529"
    }
  },
  {
    "id": "hdfc-20260919-513594cc15",
    "datetime": "2026-09-19T14:36:00+05:30",
    "amount": 2140.0,
    "merchant": "1351261010268@cnrb",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.2140.00 has been debited from your RuPay Credit Card (ending 9381) Paid to 1351261010268@cnrb Date: 19-09-26 UPI Transaction Reference Number: 129873688159",
      "ref": "129873688159"
    }
  },
  {
    "id": "hdfc-20260919-2f1ad021f6",
    "datetime": "2026-09-19T14:51:05+05:30",
    "amount": 1625.0,
    "merchant": "NEW KEERTHI SUPER MARKET",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "groceries",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.1625.00 is debited from your account ending 2851 towards VPA bhqr.1894826a@sib (NEW KEERTHI SUPER MARKET) on 19-09-26.",
      "ref": "129874563280"
    }
  },
  {
    "id": "hdfc-20260919-fb05a6c2b1",
    "datetime": "2026-09-19T14:54:56+05:30",
    "amount": 135.5,
    "merchant": "q298025755@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.135.50 has been debited from your RuPay Credit Card (ending 9381) Paid to q298025755@ybl Date: 19-09-26 UPI Transaction Reference Number: 129874781821",
      "ref": "129874781821"
    }
  },
  {
    "id": "hdfc-20260919-820d593866",
    "datetime": "2026-09-19T15:01:21+05:30",
    "amount": 980.0,
    "merchant": "LA PHARMACY",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.980.00 is debited from your account ending 2851 towards VPA paytmqr2810050501011sjr1ksxmzyw@paytm (LA PHARMACY) on 19-09-26.",
      "ref": "129875141846"
    }
  },
  {
    "id": "hdfc-20260919-403715b1d3",
    "datetime": "2026-09-19T15:10:31+05:30",
    "amount": 350.0,
    "merchant": "q623665224@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.350.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q623665224@ybl Date: 19-09-26 UPI Transaction Reference Number: 129875646771",
      "ref": "129875646771"
    }
  },
  {
    "id": "hdfc-20260920-e5a959b2de",
    "datetime": "2026-09-20T15:22:51+05:30",
    "amount": 170.0,
    "merchant": "KOKKARKKO BRIYANI and FAST FOOD",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.170.00 is debited from your account ending 2851 towards VPA 0798662a0247318.bqr@kotak (KOKKARKKO BRIYANI and FAST FOOD) on 20-09-26.",
      "ref": "129937339455"
    }
  },
  {
    "id": "icici-20260921-63a46745ff",
    "datetime": "2026-09-21T11:12:42+05:30",
    "amount": 2249.0,
    "merchant": "Bharti Airtel",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "bills_utilities",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a0c27d5690889be",
      "snippet": "INR 2249.00 on Sep 21, 2026 at 11:12:42. Info: BHARTI AIRTEL LIMITED"
    }
  },
  {
    "id": "hdfc-20260922-3a558382bc",
    "datetime": "2026-09-22T13:22:43+05:30",
    "amount": 37.2,
    "merchant": "251514771531-01@jiopay",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.37.20 has been debited from your RuPay Credit Card (ending 9381) Paid to 251514771531-01@jiopay Date: 22-09-26 UPI Transaction Reference Number: 130049042390",
      "ref": "130049042390"
    }
  },
  {
    "id": "hdfc-20260922-83c24fb641",
    "datetime": "2026-09-22T13:28:33+05:30",
    "amount": 165.0,
    "merchant": "paytmrq6fvqe@ptys",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.165.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytmrq6fvqe@ptys Date: 22-09-26 UPI Transaction Reference Number: 130049419326",
      "ref": "130049419326"
    }
  },
  {
    "id": "hdfc-20260922-8c48e6922b",
    "datetime": "2026-09-22T13:30:34+05:30",
    "amount": 50.0,
    "merchant": "q891942100@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q891942100@ybl Date: 22-09-26 UPI Transaction Reference Number: 130049552501",
      "ref": "130049552501"
    }
  },
  {
    "id": "icici-20260924-48064d7283",
    "datetime": "2026-09-24T10:12:47+05:30",
    "amount": 1810.0,
    "merchant": "APOLLO PHARMACIES LIMIT",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "healthcare",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "ICICI Credit Card transaction alert",
      "snippet": "INR 1,810.00 spent on ICICI Bank Card at APOLLO PHARMACIES LIMIT on 24-Sep-26",
      "ref": "1a0d44ca9399b314"
    }
  },
  {
    "id": "hdfc-20260924-bd5e493579",
    "datetime": "2026-09-24T14:11:27+05:30",
    "amount": 150.0,
    "merchant": "paytmqr6tdjfz@ptys",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.150.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytmqr6tdjfz@ptys",
      "ref": "130155504799"
    }
  },
  {
    "id": "hdfc-20260924-82df5cfb64",
    "datetime": "2026-09-24T21:59:32+05:30",
    "amount": 170.0,
    "merchant": "paytm.s2xvkub@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.170.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s2xvkub@pty",
      "ref": "130183258395"
    }
  },
  {
    "id": "hdfc-20260924-de2cf6f8ef",
    "datetime": "2026-09-24T22:04:05+05:30",
    "amount": 35.0,
    "merchant": "affra2000-1@okaxis",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.35.00 is debited from your account ending 2851 towards VPA affra2000-1@okaxis",
      "ref": "626791422967"
    }
  },
  {
    "id": "hdfc-20260924-92c0c2ca74",
    "datetime": "2026-09-24T23:27:27+05:30",
    "amount": 500.0,
    "merchant": "L P KRISHNASWAMY NAID",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "zoho",
      "subject": "HDFC Credit Card debit",
      "snippet": "Rs. 500.00 has been debited from your HDFC Bank Credit Card ending 8946 towards L P KRISHNASWAMY NAID"
    }
  },
  {
    "id": "hdfc-20260925-b91acba453",
    "datetime": "2026-09-25T00:28:11+05:30",
    "amount": 2.0,
    "merchant": "pradeepab35-1@okhdfcbank (MARISELVAM P)",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "You have done a UPI txn",
      "snippet": "Rs.2.00 is debited from your account ending 2851 towards VPA pradeepab35-1@okhdfcbank (MARISELVAM P)",
      "ref": "130186606566",
      "messageId": "1a0d4c85fcc93234"
    }
  },
  {
    "id": "icici-20260925-e7ab943d97",
    "datetime": "2026-09-25T10:53:53+05:30",
    "amount": 1194.0,
    "merchant": "AMAZON PAY IN E COMMERCE",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "online_shopping",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "snippet": "INR 1,194.00 on Sep 25, 2026 at 10:53:53. Info: AMAZON PAY IN E COMMERCE",
      "messageId": "1a0d705779094d78"
    }
  },
  {
    "id": "hdfc-20260925-daa499e9f1",
    "datetime": "2026-09-25T11:52:34+05:30",
    "amount": 493.05,
    "merchant": "2415147715361-01@jiopay",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.493.05 has been debited from your RuPay Credit Card (ending 9381) Paid to 2415147715361-01@jiopay",
      "ref": "130199046999",
      "messageId": "1a0d73aee8bab880"
    }
  },
  {
    "id": "hdfc-20260925-2c7e6af9c1",
    "datetime": "2026-09-25T12:14:23+05:30",
    "amount": 98.0,
    "merchant": "2415147715361-01@jiopay",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.98.00 has been debited from your RuPay Credit Card (ending 9381) Paid to 2415147715361-01@jiopay",
      "ref": "130200168461",
      "messageId": "1a0d74eea28d372f"
    }
  },
  {
    "id": "hdfc-20260926-34a6594147",
    "datetime": "2026-09-26T14:55:44+05:30",
    "amount": 1623.6,
    "merchant": "BALAJI SERVICE STATION",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "petrol_fuel",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "A payment was made using your Credit Card",
      "snippet": "Rs.1623.60 debited from Credit Card ending 8946 towards BALAJI SERVICE STATION on 26 Sep, 2026 at 14:55:44",
      "messageId": "1a0dde065f1fd5c1"
    }
  },
  {
    "id": "hdfc-20260926-ce1bed4019",
    "datetime": "2026-09-26T15:23:42+05:30",
    "amount": 230.56,
    "merchant": "2415147695362-01@jiopay",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.230.56 has been debited from your RuPay Credit Card (ending 9381) Paid to 2415147695362-01@jiopay",
      "ref": "130261247023",
      "messageId": "1a0dd229f4b237a8"
    }
  },
  {
    "id": "hdfc-20260926-ecd940bbe6",
    "datetime": "2026-09-26T21:14:16+05:30",
    "amount": 299.0,
    "merchant": "nuewz.63574863@hdfcbank",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.299.00 has been debited from your RuPay Credit Card (ending 9381) Paid to nuewz.63574863@hdfcbank",
      "ref": "130283819940",
      "messageId": "1a0de6390f9519d1"
    }
  },
  {
    "id": "icici-20260927-1ad58da571",
    "datetime": "2026-09-27T10:35:17+05:30",
    "amount": 9265.5,
    "merchant": "Payzapp Wallet",
    "bank": "ICICI",
    "paymentMethod": "credit_card",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "Transaction alert for your ICICI Bank Credit Card",
      "messageId": "1a0e3d5b30aac4fb",
      "snippet": "INR 9265.50 on Sep 27, 2026 at 10:35:17. Info: PAYZAPP WALLET"
    }
  },
  {
    "id": "hdfc-20260927-ad757334bb",
    "datetime": "2026-09-27T20:16:21+05:30",
    "amount": 40.0,
    "merchant": "paytm.s1czw0o@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1czw0o@pty",
      "ref": "130332910895",
      "messageId": "1a0e354e75e0a0a7"
    }
  },
  {
    "id": "hdfc-20260927-d6cfab5ced",
    "datetime": "2026-09-27T20:18:27+05:30",
    "amount": 80.0,
    "merchant": "q376464941@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q376464941@ybl",
      "ref": "130333062381",
      "messageId": "1a0e356d1c622141"
    }
  },
  {
    "id": "hdfc-20260927-19db269c6a",
    "datetime": "2026-09-27T20:21:13+05:30",
    "amount": 20.0,
    "merchant": "paytm.s229gx7@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s229gx7@pty",
      "ref": "130333268729",
      "messageId": "1a0e359599b5aa6b"
    }
  },
  {
    "id": "hdfc-20260927-3e54acf148",
    "datetime": "2026-09-27T20:22:10+05:30",
    "amount": 50.0,
    "merchant": "q904691898@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q904691898@ybl",
      "ref": "130333327122",
      "messageId": "1a0e35a389209a4b"
    }
  },
  {
    "id": "hdfc-20260927-38a6348b70",
    "datetime": "2026-09-27T20:23:09+05:30",
    "amount": 20.0,
    "merchant": "paytm.s1u0akf@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1u0akf@pty",
      "ref": "130333404062",
      "messageId": "1a0e35b1c33fa770"
    }
  },
  {
    "id": "hdfc-20260927-e2a00aa49e",
    "datetime": "2026-09-27T20:23:58+05:30",
    "amount": 5.0,
    "merchant": "paytm.s1u0akf@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.5.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1u0akf@pty",
      "ref": "130333452470",
      "messageId": "1a0e35bddb477641"
    }
  },
  {
    "id": "hdfc-20260927-d12361f876",
    "datetime": "2026-09-27T20:30:56+05:30",
    "amount": 250.0,
    "merchant": "paytm.s1u0akf@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.250.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1u0akf@pty",
      "ref": "130333949135",
      "messageId": "1a0e3623ea124434"
    }
  },
  {
    "id": "hdfc-20260927-6b6d68f01b",
    "datetime": "2026-09-27T20:32:45+05:30",
    "amount": 90.0,
    "merchant": "q870449752@ybl",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.90.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q870449752@ybl",
      "ref": "130334067661",
      "messageId": "1a0e363e7113becb"
    }
  },
  {
    "id": "hdfc-20260927-f47db0569d",
    "datetime": "2026-09-27T20:34:25+05:30",
    "amount": 30.0,
    "merchant": "paytm.s25lqv6@pty",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.30.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s25lqv6@pty",
      "ref": "130334188256",
      "messageId": "1a0e36575cfaa069"
    }
  },
  {
    "id": "hdfc-20260927-0c256e43cb",
    "datetime": "2026-09-27T20:38:15+05:30",
    "amount": 40.0,
    "merchant": "gpay-12211409643@okbizaxis",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "RuPay Credit Card UPI debit",
      "snippet": "Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to gpay-12211409643@okbizaxis",
      "ref": "130334445082",
      "messageId": "1a0e368f68d5d960"
    }
  },
  {
    "id": "hdfc-20260928-e5e68433e5",
    "datetime": "2026-09-28T13:49:01+05:30",
    "amount": 25000.0,
    "merchant": "nandhianandhi27@okaxis",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "❗  You have done a UPI txn. Check details!",
      "snippet": "Rs.25000.00 is debited from your account ending 2851 towards VPA nandhianandhi27@okaxis (P ANANTHI) on 28-09-26. UPI transaction reference no.: 130361449449.",
      "ref": "130361449449",
      "messageId": "1a0e718a558bf03e"
    }
  },
  {
    "id": "hdfc-20260928-93e4ee49c4",
    "datetime": "2026-09-28T22:44:19+05:30",
    "amount": 325.0,
    "merchant": "paytm-61934933@ptybl",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "❗  You have done a UPI txn. Check details!",
      "snippet": "Rs.325.00 is debited from your account ending 2851 towards VPA paytm-61934933@ptybl (IFHRMS Tamilnadu) on 28-09-26. UPI transaction reference no.: 130392102668.",
      "ref": "130392102668",
      "messageId": "1a0e902bba05ea87"
    }
  },
  {
    "id": "hdfc-20260930-fa88a6c219",
    "datetime": "2026-09-30T14:11:12+05:30",
    "amount": 1575.0,
    "merchant": "tamilshree28@oksbi",
    "bank": "HDFC",
    "paymentMethod": "upi",
    "category": "other",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "❗  You have done a UPI txn. Check details!",
      "snippet": "Rs.1575.00 is debited from your account ending 2851 towards VPA tamilshree28@oksbi (BALAJI PRABHU V R) on 30-09-26. UPI transaction reference no.: 130466775778.",
      "ref": "130466775778",
      "messageId": "1a0f179ad5c17804"
    }
  },
  {
    "id": "hdfc-20260930-ce4922597e",
    "datetime": "2026-09-30T20:32:25+05:30",
    "amount": 100.0,
    "merchant": "paytmqr6l6bci@ptys",
    "bank": "HDFC",
    "paymentMethod": "credit_card",
    "category": "food_dining",
    "status": "posted",
    "source": {
      "provider": "gmail",
      "subject": "❗  You have done a UPI txn. Check details!",
      "snippet": "Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytmqr6l6bci@ptys Date: 30-09-26 UPI Transaction Reference Number: 130490962831",
      "ref": "130490962831",
      "messageId": "1a0f2d6b2924e0f6"
    }
  },
{
  "id": "hdfc-20261001-3d72ec6c61",
  "datetime": "2026-10-01T22:31:57+05:30",
  "amount": 4000.0,
  "merchant": "pradeepab35-1@okhdfcbank (MARISELVAM P)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.4000.00 is debited from your account ending 2851 towards VPA pradeepab35-1@okhdfcbank (MARISELVAM P) on 01-10-26. UPI transaction reference no.: 664054434693",
    "ref": "664054434693",
    "messageId": "1a0f86a7d4d3c359"
  }
},
{
  "id": "hdfc-20261002-16dc887fc5",
  "datetime": "2026-10-02T12:40:14+05:30",
  "amount": 35.0,
  "merchant": "paytmqr6v60ln@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.35.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytmqr6v60ln@ptys Date: 02-10-26 UPI Transaction Reference Number: 130576434917",
    "ref": "130576434917",
    "messageId": "1a0fb731aa1af4d8"
  }
},
{
  "id": "hdfc-20261002-68cb2eef06",
  "datetime": "2026-10-02T13:21:12+05:30",
  "amount": 400.0,
  "merchant": "pinelabs.11489778@pineaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.400.00 has been debited from your RuPay Credit Card (ending 9381) Paid to pinelabs.11489778@pineaxis Date: 02-10-26 UPI Transaction Reference Number: 130578751508",
    "ref": "130578751508",
    "messageId": "1a0fb989cf3b242a"
  }
},
{
  "id": "hdfc-20261002-dcb9030062",
  "datetime": "2026-10-02T16:44:21+05:30",
  "amount": 450.0,
  "merchant": "kprresots364@tmb",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "leisure",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.450.00 has been debited from your RuPay Credit Card (ending 9381) Paid to kprresots364@tmb Date: 02-10-26 UPI Transaction Reference Number: 130589154569",
    "ref": "130589154569",
    "messageId": "1a0fc529a0f37dcd"
  }
},
{
  "id": "hdfc-20261002-9118ff1872",
  "datetime": "2026-10-02T17:58:45+05:30",
  "amount": 60.0,
  "merchant": "paytm.s2ezl7v@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s2ezl7v@pty Date: 02-10-26 UPI Transaction Reference Number: 130593861759",
    "ref": "130593861759",
    "messageId": "1a0fc96c2a3fdd6e"
  }
},
{
  "id": "hdfc-20261003-e4cd2fafd3",
  "datetime": "2026-10-03T16:36:28+05:30",
  "amount": 20590.0,
  "merchant": "Payzapp Wallet",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Rs. 20590.00 has been debited from your HDFC Bank Credit Card ending 8946 towards PAYZAPP WALLET on 03 Oct, 2026 at 16:36:28.",
    "messageId": "1a101c5c4afdb1fe"
  }
},
{
  "id": "hdfc-20261004-431d6965b2",
  "datetime": "2026-10-04T11:34:57+05:30",
  "amount": 50000.0,
  "merchant": "The Royal Lands and Nest Cooperative",
  "bank": "HDFC",
  "paymentMethod": "bank_transfer",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "View: Account update for your HDFC Bank A/c",
    "snippet": "Rs. 50000 has been deducted from your Account No. ending in XX2851 for a Transfer to payee The Royal Lands and Nest Cooperative via HDFC Bank Online Banking.",
    "messageId": "1a105840f41ea41b"
  }
},
{
  "id": "hdfc-20261004-b45ecd6580",
  "datetime": "2026-10-04T15:01:14+05:30",
  "amount": 558.0,
  "merchant": "swiggyinstamartecom@axb",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.558.00 has been debited from your RuPay Credit Card (ending 9381) Paid to swiggyinstamartecom@axb Date: 04-10-26 UPI Transaction Reference Number: 130703413534",
    "ref": "130703413534",
    "messageId": "1a10640e4be2b771"
  }
},
{
  "id": "hdfc-20261005-dceb02f3a8",
  "datetime": "2026-10-05T12:56:46+05:30",
  "amount": 220.0,
  "merchant": "2415147695362-01@jiopay",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.220.00 has been debited from your RuPay Credit Card (ending 9381) Paid to 2415147695362-01@jiopay Date: 05-10-26 UPI Transaction Reference Number: 130751949681",
    "ref": "130751949681",
    "messageId": "1a10af555a44d387"
  }
},
{
  "id": "hdfc-20261005-2823e08e9d",
  "datetime": "2026-10-05T13:07:05+05:30",
  "amount": 87.0,
  "merchant": "q538066144@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.87.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q538066144@ybl Date: 05-10-26 UPI Transaction Reference Number: 130752553607",
    "ref": "130752553607",
    "messageId": "1a10afec7644d98b"
  }
},
{
  "id": "hdfc-20261005-239041ac20",
  "datetime": "2026-10-05T13:11:51+05:30",
  "amount": 154.0,
  "merchant": "q298025755@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.154.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q298025755@ybl Date: 05-10-26 UPI Transaction Reference Number: 130752834509",
    "ref": "130752834509",
    "messageId": "1a10b0327df2d961"
  }
},
{
  "id": "hdfc-20261005-2f9afe146f",
  "datetime": "2026-10-05T13:14:13+05:30",
  "amount": 50.0,
  "merchant": "bhqr.1849286a@sib (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.50.00 is debited from your account ending 2851 towards VPA bhqr.1849286a@sib (NEW KEERTHI SUPER MARKET) on 05-10-26. UPI transaction reference no.: 130752987414",
    "ref": "130752987414",
    "messageId": "1a10b054e5d66704"
  }
},
{
  "id": "hdfc-20261005-9b5b35fd24",
  "datetime": "2026-10-05T13:16:29+05:30",
  "amount": 72.0,
  "merchant": "1351261010268@cnrb",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.72.00 has been debited from your RuPay Credit Card (ending 9381) Paid to 1351261010268@cnrb Date: 05-10-26 UPI Transaction Reference Number: 130753126409",
    "ref": "130753126409",
    "messageId": "1a10b07661ee3e91"
  }
},
{
  "id": "manual-emi-20261006-hdfc",
  "datetime": "2026-10-06T09:00:00+05:30",
  "amount": 23857.0,
  "merchant": "HDFC EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring HDFC EMI Rs.23857 on 6th"
  }
},
{
  "id": "manual-emi-20261007-pratheba-hdfc",
  "datetime": "2026-10-07T09:00:00+05:30",
  "amount": 25408.0,
  "merchant": "Pratheba HDFC loan EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring Pratheba HDFC loan EMI Rs.25408 on 7th"
  }
},
{
  "id": "icici-20261007-feba6cd497",
  "datetime": "2026-10-07T13:15:27+05:30",
  "amount": 440.0,
  "merchant": "Mother Hood",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "messageId": "1a115533524d2101",
    "snippet": "INR 440.00 on Oct 07, 2026 at 01:15:27. Info: MOTHER HOOD"
  }
},
{
  "id": "hdfc-20261007-ddeac3d75c",
  "datetime": "2026-10-07T14:48:52+05:30",
  "amount": 70.0,
  "merchant": "q043269610@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.70.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q043269610@ybl Date: 07-10-26 UPI Transaction Reference Number: 130870436688",
    "ref": "130870436688",
    "messageId": "1a115a8ac1697a83"
  }
},
{
  "id": "icici-20261007-850be7bf28",
  "datetime": "2026-10-07T14:58:53+05:30",
  "amount": 1703.1,
  "merchant": "KM Petro Fuels",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "messageId": "1a115b1e79dbfee6",
    "snippet": "INR 1703.10 on Oct 07, 2026 at 02:58:53. Info: KM PETRO FUELS"
  }
},
{
  "id": "hdfc-20261007-95b3340354",
  "datetime": "2026-10-07T21:47:43+05:30",
  "amount": 60.0,
  "merchant": "paytmqr1tu0hq4o1a@paytm",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytmqr1tu0hq4o1a@paytm Date: 07-10-26 UPI Transaction Reference Number: 130898782926",
    "ref": "130898782926",
    "messageId": "1a1172824bfbffd5"
  }
},
{
  "id": "hdfc-20261007-f49a9d094d",
  "datetime": "2026-10-07T21:49:56+05:30",
  "amount": 390.0,
  "merchant": "q289224018@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.390.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q289224018@ybl Date: 07-10-26 UPI Transaction Reference Number: 130898897351",
    "ref": "130898897351",
    "messageId": "1a1172a30932328e"
  }
},
{
  "id": "icici-20261008-fab4a83412",
  "datetime": "2026-10-08T12:22:11+05:30",
  "amount": 227.08,
  "merchant": "KM Petro Fuels",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "messageId": "1a11a48d3e87c54d",
    "snippet": "INR 227.08 on Oct 08, 2026 at 12:22:11. Info: KM PETRO FUELS"
  }
},
{
  "id": "hdfc-20261009-9c823b121b",
  "datetime": "2026-10-09T11:53:54+05:30",
  "amount": 50.0,
  "merchant": "pinelabs.stq3788667@pineaxis (SUPER SARAVANA STORES TEX)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.50.00 is debited from your account ending 2851 towards VPA pinelabs.stq3788667@pineaxis (SUPER SARAVANA STORES TEX) on 09-10-26. UPI transaction reference no.: 130975939100",
    "ref": "130975939100",
    "messageId": "1a11f55343f1cbae"
  }
},
{
  "id": "icici-20261009-67ec29699b",
  "datetime": "2026-10-09T13:09:36+05:30",
  "amount": 3194.0,
  "merchant": "Saravana Stores Tex",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "messageId": "1a11f9a96464fbe6",
    "snippet": "INR 3194.00 on Oct 09, 2026 at 01:09:36. Info: SARAVANA STORES TEX"
  }
},
{
  "id": "hdfc-20261009-89acf4755a",
  "datetime": "2026-10-09T13:55:42+05:30",
  "amount": 240.0,
  "merchant": "q588869701@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.240.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q588869701@ybl Date: 09-10-26 UPI Transaction Reference Number: 130982995489",
    "ref": "130982995489",
    "messageId": "1a11fc4b7e750d97"
  }
},
{
  "id": "hdfc-20261009-ddba3f75ab",
  "datetime": "2026-10-09T19:20:18+05:30",
  "amount": 5900.0,
  "merchant": "axisbankhlmortgages.rzp@axisbank (AXIS BANK HL MORTGAGES)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.5900.00 is debited from your account ending 2851 towards VPA axisbankhlmortgages.rzp@axisbank (AXIS BANK HL MORTGAGES) on 09-10-26. UPI transaction reference no.: 877210632826",
    "ref": "877210632826",
    "messageId": "1a120ede1d962935"
  }
},
{
  "id": "hdfc-20261010-7b0ff8e86d",
  "datetime": "2026-10-10T07:48:08+05:30",
  "amount": 3966.65,
  "merchant": "Acko General Insurance",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Rs. 3966.65 has been debited from your HDFC Bank Credit Card ending 8946 towards ACKO COM CYBS SI on 10 Oct, 2026 at 07:48:08.",
    "messageId": "1a1239ab2aa796ab"
  }
},
{
  "id": "manual-emi-20261010-land-loan",
  "datetime": "2026-10-10T09:00:00+05:30",
  "amount": 9541.0,
  "merchant": "Land loan EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring Land loan EMI Rs.9541 on 10th"
  }
},
{
  "id": "manual-emi-20261010-home-loan",
  "datetime": "2026-10-10T09:01:00+05:30",
  "amount": 25497.0,
  "merchant": "Home loan EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring Home loan EMI Rs.25497 on 10th"
  }
},
{
  "id": "manual-emi-20261010-land-insurance-loan",
  "datetime": "2026-10-10T09:02:00+05:30",
  "amount": 289.0,
  "merchant": "Land insurance loan EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring Land insurance loan EMI Rs.289 on 10th"
  }
},
{
  "id": "manual-emi-20261010-home-insurance-loan",
  "datetime": "2026-10-10T09:03:00+05:30",
  "amount": 877.0,
  "merchant": "Home insurance loan EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring Home insurance loan EMI Rs.877 on 10th"
  }
},
{
  "id": "icici-20261010-ff094039be",
  "datetime": "2026-10-10T11:38:34+05:30",
  "amount": 3088.5,
  "merchant": "Payzapp Wallet",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "messageId": "1a1246dac4faf4ec",
    "snippet": "INR 3088.50 on Oct 10, 2026 at 11:38:34. Info: PAYZAPP WALLET"
  }
},
{
  "id": "hdfc-20261010-440260f870",
  "datetime": "2026-10-10T11:45:48+05:30",
  "amount": 1000.0,
  "merchant": "8148474692-1@okbizaxis (GSR ENTERPRISES)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1000.00 is debited from your account ending 2851 towards VPA 8148474692-1@okbizaxis (GSR ENTERPRISES) on 10-10-26. UPI transaction reference no.: 131033733582",
    "ref": "131033733582",
    "messageId": "1a12474239e12b8b"
  }
},
{
  "id": "hdfc-20261010-b98e0c35a4",
  "datetime": "2026-10-10T16:19:19+05:30",
  "amount": 866.71,
  "merchant": "paytm.d19587527675@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.866.71 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.d19587527675@pty Date: 10-10-26 UPI Transaction Reference Number: 131049001210",
    "ref": "131049001210",
    "messageId": "1a1256e919d4e0e5"
  }
},
{
  "id": "hdfc-20261011-634e60aea1",
  "datetime": "2026-10-11T16:12:27+05:30",
  "amount": 240.0,
  "merchant": "paytm.s1ecw85@pty (M D S BAKES CHETTIPALAYAM)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.240.00 is debited from your account ending 2851 towards VPA paytm.s1ecw85@pty (M D S BAKES CHETTIPALAYAM) on 11-10-26. UPI transaction reference no.: 131107274048",
    "ref": "131107274048",
    "messageId": "1a12a8ea6f1738f3"
  }
},
{
  "id": "hdfc-20261011-fb05a6396e",
  "datetime": "2026-10-11T20:21:17+05:30",
  "amount": 20.0,
  "merchant": "paytm.s25qe2r@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s25qe2r@pty Date: 11-10-26 UPI Transaction Reference Number: 131125001134",
    "ref": "131125001134",
    "messageId": "1a12b727017d5749"
  }
},
{
  "id": "hdfc-20261011-351edf9d93",
  "datetime": "2026-10-11T20:25:33+05:30",
  "amount": 70.0,
  "merchant": "gpay-11256375359@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.70.00 has been debited from your RuPay Credit Card (ending 9381) Paid to gpay-11256375359@okbizaxis Date: 11-10-26 UPI Transaction Reference Number: 131125309111",
    "ref": "131125309111",
    "messageId": "1a12b765c864be2f"
  }
},
{
  "id": "hdfc-20261011-cf82234c8a",
  "datetime": "2026-10-11T20:30:26+05:30",
  "amount": 40.0,
  "merchant": "gpay-12190197724@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to gpay-12190197724@okbizaxis Date: 11-10-26 UPI Transaction Reference Number: 131125641722",
    "ref": "131125641722",
    "messageId": "1a12b7acee9ca74c"
  }
},
{
  "id": "hdfc-20261011-d6a43dfc78",
  "datetime": "2026-10-11T20:31:51+05:30",
  "amount": 20.0,
  "merchant": "paytm.s1czw0o@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1czw0o@pty Date: 11-10-26 UPI Transaction Reference Number: 131125744857",
    "ref": "131125744857",
    "messageId": "1a12b7c217b3ad4f"
  }
},
{
  "id": "hdfc-20261011-107766de11",
  "datetime": "2026-10-11T20:33:31+05:30",
  "amount": 40.0,
  "merchant": "gpay-12194011012@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to gpay-12194011012@okbizaxis Date: 11-10-26 UPI Transaction Reference Number: 131125863331",
    "ref": "131125863331",
    "messageId": "1a12b7da886cc72e"
  }
},
{
  "id": "hdfc-20261011-c2ffac3ec6",
  "datetime": "2026-10-11T20:34:49+05:30",
  "amount": 20.0,
  "merchant": "paytm.s1u0akf@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1u0akf@pty Date: 11-10-26 UPI Transaction Reference Number: 131125957724",
    "ref": "131125957724",
    "messageId": "1a12b7ec96fe2f61"
  }
},
{
  "id": "hdfc-20261011-d4f5bd8b5a",
  "datetime": "2026-10-11T20:36:00+05:30",
  "amount": 100.0,
  "merchant": "paytm.s1tnqtg@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to paytm.s1tnqtg@pty Date: 11-10-26 UPI Transaction Reference Number: 131126030176",
    "ref": "131126030176",
    "messageId": "1a12b7ff1962cf70"
  }
},
{
  "id": "hdfc-20261011-31a28938f6",
  "datetime": "2026-10-11T20:36:34+05:30",
  "amount": 20.0,
  "merchant": "q870449752@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q870449752@ybl Date: 11-10-26 UPI Transaction Reference Number: 131126069643",
    "ref": "131126069643",
    "messageId": "1a12b80706a07952"
  }
},
{
  "id": "hdfc-20261011-b3b6d5a6b6",
  "datetime": "2026-10-11T20:37:27+05:30",
  "amount": 120.0,
  "merchant": "bharatpe90727608122@yesbankltd",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.120.00 has been debited from your RuPay Credit Card (ending 9381) Paid to bharatpe90727608122@yesbankltd Date: 11-10-26 UPI Transaction Reference Number: 131126116834",
    "ref": "131126116834",
    "messageId": "1a12b813832b3d80"
  }
},
{
  "id": "hdfc-20261011-d70498baf2",
  "datetime": "2026-10-11T20:41:11+05:30",
  "amount": 140.0,
  "merchant": "gpay-12210349637@okbizaxis (NANDAKUMAR VEGETABLES)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.140.00 is debited from your account ending 2851 towards VPA gpay-12210349637@okbizaxis (NANDAKUMAR VEGETABLES) on 11-10-26. UPI transaction reference no.: 131126379683",
    "ref": "131126379683",
    "messageId": "1a12b84a9f2d9091"
  }
},
{
  "id": "hdfc-20261011-1b860e7896",
  "datetime": "2026-10-11T22:04:03+05:30",
  "amount": 199.0,
  "merchant": "netflixupi.payu@hdfcbank (NETFLIX COM)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "leisure",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.199.00 is debited from your account ending 2851 towards VPA netflixupi.payu@hdfcbank (NETFLIX COM) on 11-10-26. UPI transaction reference no.: 104230241938",
    "ref": "104230241938",
    "messageId": "1a12bd083d37457d"
  }
},
{
  "id": "hdfc-20261012-3693f34f7d",
  "datetime": "2026-10-12T11:17:56+05:30",
  "amount": 119.0,
  "merchant": "equalidentitypr346432.rzprec@rxairtel (EQUALIDENTITYPRIVATELIMITED)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.119.00 is debited from your account ending 2851 towards VPA equalidentitypr346432.rzprec@rxairtel (EQUALIDENTITYPRIVATELIMITED) on 12-10-26. UPI transaction reference no.: 628511402605",
    "ref": "628511402605",
    "messageId": "1a12ea753b03446a"
  }
},
{
  "id": "hdfc-20261012-e06da3976f",
  "datetime": "2026-10-12T13:43:22+05:30",
  "amount": 1.0,
  "merchant": "pradeepab35-2@okhdfcbank (PRATHEBA M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1.00 is debited from your account ending 2851 towards VPA pradeepab35-2@okhdfcbank (PRATHEBA M) on 12-10-26. UPI transaction reference no.: 628559235249",
    "ref": "628559235249",
    "messageId": "1a12f2c801b8f5a7"
  }
},
{
  "id": "hdfc-20261012-4282b9b57c",
  "datetime": "2026-10-12T22:00:02+05:30",
  "amount": 228.0,
  "merchant": "paytm.s180kyp@pty (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.228.00 is debited from your account ending 2851 towards VPA paytm.s180kyp@pty (NEW KEERTHI SUPER MARKET) on 12-10-26. UPI transaction reference no.: 131186364946",
    "ref": "131186364946",
    "messageId": "1a130f33dd6ec49a"
  }
},
{
  "id": "icici-20261013-90cc276794",
  "datetime": "2026-10-13T19:40:11+05:30",
  "amount": 340.62,
  "merchant": "KM PETRO FUELS",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 340.62 on Oct 13, 2026 at 07:40:11. Info: KM PETRO FUELS",
    "messageId": "1a1359a3e278f0b3"
  }
},
{
  "id": "hdfc-20261013-8e9169eb79",
  "datetime": "2026-10-13T20:16:32+05:30",
  "amount": 300.0,
  "merchant": "q783845450@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.300.00 has been debited from your RuPay Credit Card (ending 9381) Paid to q783845450@ybl Date: 13-10-26 UPI Transaction Reference Number: 131235779056",
    "ref": "131235779056",
    "messageId": "1a135bad4e655188"
  }
},
{
  "id": "hdfc-20261013-3ab5245517",
  "datetime": "2026-10-13T23:33:04+05:30",
  "amount": 80.0,
  "merchant": "paytm.s22agis@pty (SRI PERIYANAYAKI HOTEL)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.80.00 is debited from your account ending 2851 towards VPA paytm.s22agis@pty (SRI PERIYANAYAKI HOTEL) on 13-10-26. UPI transaction reference no.: 131245108491",
    "ref": "131245108491",
    "messageId": "1a1366ec58c5904b"
  }
},
{
  "id": "hdfc-20261014-d2455f5162",
  "datetime": "2026-10-14T07:11:05+05:30",
  "amount": 371.0,
  "merchant": "*********wc6q@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.371.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********wc6q@pty Date: 14-10-26 UPI Transaction Reference Number: 131247936949",
    "ref": "131247936949",
    "messageId": "1a13812163963a42"
  }
},
{
  "id": "hdfc-20261014-fb6a3c368b",
  "datetime": "2026-10-14T10:28:20+05:30",
  "amount": 1580.0,
  "merchant": "************9514@myesaf",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1580.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************9514@myesaf Date: 14-10-26 UPI Transaction Reference Number: 131255628987",
    "ref": "131255628987",
    "messageId": "1a138c6ac49370c8"
  }
},
{
  "id": "hdfc-20261014-c0265972bc",
  "datetime": "2026-10-14T13:01:56+05:30",
  "amount": 4700.0,
  "merchant": "*********6435@tmb (SARAVANAN MATHIYALAG)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.4700.00 is debited from your account ending 2851 towards VPA *********6435@tmb (SARAVANAN MATHIYALAG) on 14-10-26. UPI transaction reference no.: 628727642322",
    "ref": "628727642322",
    "messageId": "1a13953486b88980"
  }
},
{
  "id": "hdfc-20261014-90cb2eb40f",
  "datetime": "2026-10-14T14:38:17+05:30",
  "amount": 814.0,
  "merchant": "*********b2kv@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.814.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********b2kv@ptys Date: 14-10-26 UPI Transaction Reference Number: 131269335093",
    "ref": "131269335093",
    "messageId": "1a139ab7f86b70b1"
  }
},
{
  "id": "hdfc-20261014-3ee384ab04",
  "datetime": "2026-10-14T14:43:27+05:30",
  "amount": 3500.0,
  "merchant": "************sh79@okicici (SANTHOSH KUMAR A)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.3500.00 is debited from your account ending 2851 towards VPA ************sh79@okicici (SANTHOSH KUMAR A) on 14-10-26. UPI transaction reference no.: 131269600199",
    "ref": "131269600199",
    "messageId": "1a139b03b27035ab"
  }
},
{
  "id": "hdfc-20261014-10bb435fc2",
  "datetime": "2026-10-14T18:57:05+05:30",
  "amount": 2760.0,
  "merchant": "************1972@oksbi (MURUGAN S)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.2760.00 is debited from your account ending 2851 towards VPA ************1972@oksbi (MURUGAN S) on 14-10-26. UPI transaction reference no.: 131285109069",
    "ref": "131285109069",
    "messageId": "1a13a98763352e22"
  }
},
{
  "id": "hdfc-20261014-ffb84aaf58",
  "datetime": "2026-10-14T19:06:04+05:30",
  "amount": 50000.0,
  "merchant": "The Royal Lands and Nest Cooperative",
  "bank": "HDFC",
  "paymentMethod": "bank_transfer",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "View: Account update for your HDFC Bank A/c",
    "snippet": "Rs. 50000 has been deducted from your Account No. ending in XX2851 for a Transfer to payee The Royal Lands and Nest Cooperative via HDFC Bank Online Banking.",
    "messageId": "1a13aa0a8a3928eb"
  }
},
{
  "id": "hdfc-20261014-7d8dddb782",
  "datetime": "2026-10-14T20:40:04+05:30",
  "amount": 140.0,
  "merchant": "*********mod8@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.140.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********mod8@pty Date: 14-10-26 UPI Transaction Reference Number: 131293504650",
    "ref": "131293504650",
    "messageId": "1a13af6bd3ffa17e"
  }
},
{
  "id": "hdfc-20261015-b8a6e168a1",
  "datetime": "2026-10-15T01:34:22+05:30",
  "amount": 820.89,
  "merchant": "WWW AIRTEL IN SI (Airtel Autopay)",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Rs. 820.89 has been debited from your HDFC Bank Credit Card ending 8946 towards WWW AIRTEL IN SI on 15 Oct, 2026 at 01:34:22.",
    "messageId": "1a13c043d30dd5f6"
  }
},
{
  "id": "hdfc-20261015-79a88c0665",
  "datetime": "2026-10-15T11:00:57+05:30",
  "amount": 220.0,
  "merchant": "*********qjhm@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.220.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********qjhm@pty Date: 15-10-26 UPI Transaction Reference Number: 131313374899",
    "ref": "131313374899",
    "messageId": "1a13e0ae5ca53223"
  }
},
{
  "id": "icici-20261015-7b21ce4972",
  "datetime": "2026-10-15T11:29:03+05:30",
  "amount": 1624.0,
  "merchant": "SREE MAHAVISHNU FUELS",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 1624.00 on Oct 15, 2026 at 11:29:03. Info: SREE MAHAVISHNU FUELS",
    "messageId": "1a13e24bd14300b4"
  }
},
{
  "id": "hdfc-20261015-3d2c205a8d",
  "datetime": "2026-10-15T13:31:30+05:30",
  "amount": 2327.0,
  "merchant": "***************.bqr@kotak (SHRE ISHWARIA MEDICALS)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "healthcare",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.2327.00 is debited from your account ending 2851 towards VPA ***************.bqr@kotak (SHRE ISHWARIA MEDICALS) on 15-10-26. UPI transaction reference no.: 131321632904",
    "ref": "131321632904",
    "messageId": "1a13e94b4aaacb49"
  }
},
{
  "id": "hdfc-20261015-7b951e5da0",
  "datetime": "2026-10-15T13:40:47+05:30",
  "amount": 590.0,
  "merchant": "******2863@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.590.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******2863@ybl Date: 15-10-26 UPI Transaction Reference Number: 131322172731",
    "ref": "131322172731",
    "messageId": "1a13e9d33845f90b"
  }
},
{
  "id": "hdfc-20261015-f96ea1e0ec",
  "datetime": "2026-10-15T13:41:08+05:30",
  "amount": 9.0,
  "merchant": "******2863@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.9.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******2863@ybl Date: 15-10-26 UPI Transaction Reference Number: 131322184863",
    "ref": "131322184863",
    "messageId": "1a13e9d89e289d32"
  }
},
{
  "id": "hdfc-20261015-28ef0ab96a",
  "datetime": "2026-10-15T17:17:41+05:30",
  "amount": 200.0,
  "merchant": "***********shnu@oksbi (S VISHNU PANDIYAN)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.200.00 is debited from your account ending 2851 towards VPA ***********shnu@oksbi (S VISHNU PANDIYAN) on 15-10-26. UPI transaction reference no.: 131333497796",
    "ref": "131333497796",
    "messageId": "1a13f63cf4910652"
  }
},
{
  "id": "hdfc-20261016-6063ed664a",
  "datetime": "2026-10-16T20:50:30+05:30",
  "amount": 200.0,
  "merchant": "****************load@apl (Amazon Pay Balance)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "online_shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.200.00 is debited from your account ending 2851 towards VPA ****************load@apl (Amazon Pay Balance) on 16-10-26. UPI transaction reference no.: 131403293167",
    "ref": "131403293167",
    "messageId": "1a1454d02cb6b595"
  }
},
{
  "id": "icici-20261017-610f6c5b31",
  "datetime": "2026-10-17T09:33:02+05:30",
  "amount": 445.39,
  "merchant": "ZOMATO",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 445.39 on Oct 17, 2026 at 09:33:02. Info: ZOMATO",
    "messageId": "1a14a9b0cb6b4d32"
  }
},
{
  "id": "hdfc-20261017-98473afe18",
  "datetime": "2026-10-17T13:37:14+05:30",
  "amount": 112.0,
  "merchant": "******6144@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.112.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******6144@ybl Date: 17-10-26 UPI Transaction Reference Number: 131430432931",
    "ref": "131430432931",
    "messageId": "1a148e6b5abf9127"
  }
},
{
  "id": "hdfc-20261017-9d53211d42",
  "datetime": "2026-10-17T13:39:40+05:30",
  "amount": 244.0,
  "merchant": "*********286a@sib (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.244.00 is debited from your account ending 2851 towards VPA *********286a@sib (NEW KEERTHI SUPER MARKET) on 17-10-26. UPI transaction reference no.: 131430579931",
    "ref": "131430579931",
    "messageId": "1a148e8ea3b5cbd2"
  }
},
{
  "id": "hdfc-20261017-233fef7f1a",
  "datetime": "2026-10-17T17:03:34+05:30",
  "amount": 800.0,
  "merchant": "******1165@kotakbank (PRAKASH MAYILSAMY)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.800.00 is debited from your account ending 2851 towards VPA ******1165@kotakbank (PRAKASH MAYILSAMY) on 17-10-26. UPI transaction reference no.: 665634587300",
    "ref": "665634587300",
    "messageId": "1a149a3953235db0"
  }
},
{
  "id": "hdfc-20261017-71fba8b540",
  "datetime": "2026-10-17T19:48:30+05:30",
  "amount": 600.0,
  "merchant": "*********35-2@okhdfcbank (PRATHEBA M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.600.00 is debited from your account ending 2851 towards VPA *********35-2@okhdfcbank (PRATHEBA M) on 17-10-26. UPI transaction reference no.: 131453547391",
    "ref": "131453547391",
    "messageId": "1a14a3a92551e6d1"
  }
},
{
  "id": "hdfc-20261017-27d8ecbe87",
  "datetime": "2026-10-17T20:08:02+05:30",
  "amount": 17281.0,
  "merchant": "The Royal Lands and Nest Cooperative",
  "bank": "HDFC",
  "paymentMethod": "bank_transfer",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "View: Account update for your HDFC Bank A/c",
    "snippet": "Rs. 17281 has been deducted from your Account No. ending in XX2851 for a Transfer to payee The Royal Lands and Nest Cooperative via HDFC Bank Online Banking.",
    "messageId": "1a14a4c76b5ec099"
  }
},
{
  "id": "hdfc-20261018-697b8525cd",
  "datetime": "2026-10-18T13:42:20+05:30",
  "amount": 373.0,
  "merchant": "******************10-4@oksbi (SOWMIYA M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.373.00 is debited from your account ending 2851 towards VPA ******************10-4@oksbi (SOWMIYA M) on 18-10-26. UPI transaction reference no.: 131485235196",
    "ref": "131485235196",
    "messageId": "1a14e11b5f4d31bb"
  }
},
{
  "id": "hdfc-20261018-ffdc20bab0",
  "datetime": "2026-10-18T13:50:57+05:30",
  "amount": 1027.0,
  "merchant": "******0642@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1027.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******0642@ybl Date: 18-10-26 UPI Transaction Reference Number: 131485694405",
    "ref": "131485694405",
    "messageId": "1a14e199b3f8afdc"
  }
},
{
  "id": "hdfc-20261018-257095e683",
  "datetime": "2026-10-18T18:10:34+05:30",
  "amount": 200.0,
  "merchant": "*****************33-1@okaxis (PHOTO PLUS)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.200.00 is debited from your account ending 2851 towards VPA *****************33-1@okaxis (PHOTO PLUS) on 18-10-26. UPI transaction reference no.: 131499599487",
    "ref": "131499599487",
    "messageId": "1a14f074d81df157"
  }
},
{
  "id": "icici-20261018-1c7d273e16",
  "datetime": "2026-10-18T22:05:39+05:30",
  "amount": 9312.0,
  "merchant": "SARAVANA STORES TEX",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 9,312.00 on Oct 18, 2026 at 10:05:39. Info: SARAVANA STORES TEX",
    "messageId": "1a14fdeba5040689"
  }
},
{
  "id": "hdfc-20261019-124cc7b558",
  "datetime": "2026-10-19T10:32:20+05:30",
  "amount": 935.0,
  "merchant": "*************0571@yapl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.935.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *************0571@yapl Date: 19-10-26 UPI Transaction Reference Number: 131527617817",
    "ref": "131527617817",
    "messageId": "1a1528a1c4587f44"
  }
},
{
  "id": "hdfc-20261019-27e28143ce",
  "datetime": "2026-10-19T10:33:13+05:30",
  "amount": 60.0,
  "merchant": "*************0571@yapl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *************0571@yapl Date: 19-10-26 UPI Transaction Reference Number: 131527664600",
    "ref": "131527664600",
    "messageId": "1a1528aec3ce511b"
  }
},
{
  "id": "icici-20261019-04c0e5a9c1",
  "datetime": "2026-10-19T14:01:57+05:30",
  "amount": 1313.0,
  "merchant": "MEESHO",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "online_shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 1,313.00 on Oct 19, 2026 at 02:01:57. Info: MEESHO",
    "messageId": "1a1534a13b650137"
  }
},
{
  "id": "hdfc-20261019-5c9193f49f",
  "datetime": "2026-10-19T14:22:49+05:30",
  "amount": 400.0,
  "merchant": "*****************33-1@okaxis (rrbalasubramanian33-1@okaxis)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.400.00 is debited from your account ending 2851 towards VPA *****************33-1@okaxis (rrbalasubramanian33-1@okaxis) on 19-10-26. UPI transaction reference no.: 665838085708",
    "ref": "665838085708",
    "messageId": "1a1535d238924e32"
  }
},
{
  "id": "hdfc-20261019-1e64422778",
  "datetime": "2026-10-19T17:09:19+05:30",
  "amount": 7709.0,
  "merchant": "*********************.rzp@rxairtel (EUREKA FORBES LTDAMC)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.7709.00 is debited from your account ending 2851 towards VPA *********************.rzp@rxairtel (EUREKA FORBES LTDAMC) on 19-10-26. UPI transaction reference no.: 131547828532",
    "ref": "131547828532",
    "messageId": "1a153f592efdc04f"
  }
},
{
  "id": "hdfc-20261019-3cc52fd5d6",
  "datetime": "2026-10-19T21:02:11+05:30",
  "amount": 88.9,
  "merchant": "************1-01@jiopay",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.88.90 has been debited from your RuPay Credit Card (ending 9381) Paid to ************1-01@jiopay Date: 19-10-26 UPI Transaction Reference Number: 131563319083",
    "ref": "131563319083",
    "messageId": "1a154cac267009be"
  }
},
{
  "id": "hdfc-20261020-6aa1542144",
  "datetime": "2026-10-20T14:21:32+05:30",
  "amount": 1119.0,
  "merchant": "**************4703@pty (SARASHAPE IN)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1119.00 is debited from your account ending 2851 towards VPA **************4703@pty (SARASHAPE IN) on 20-10-26. UPI transaction reference no.: 131590287837",
    "ref": "131590287837",
    "messageId": "1a15882542d21b38"
  }
},
{
  "id": "hdfc-20261020-675bcebebd",
  "datetime": "2026-10-20T14:47:55+05:30",
  "amount": 499.0,
  "merchant": "**************7294@pty (Prisma Garments Saravanampatti)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.499.00 is debited from your account ending 2851 towards VPA **************7294@pty (Prisma Garments Saravanampatti) on 20-10-26. UPI transaction reference no.: 131591497629",
    "ref": "131591497629",
    "messageId": "1a1589a79b843e56"
  }
},
{
  "id": "hdfc-20261020-5d319c290b",
  "datetime": "2026-10-20T14:48:41+05:30",
  "amount": 75.0,
  "merchant": "*********t50k@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.75.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********t50k@pty Date: 20-10-26 UPI Transaction Reference Number: 131591530147",
    "ref": "131591530147",
    "messageId": "1a1589b2c6045314"
  }
},
{
  "id": "hdfc-20261020-17b4b9198e",
  "datetime": "2026-10-20T15:28:07+05:30",
  "amount": 227.0,
  "merchant": "*********e6hb@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.227.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********e6hb@pty Date: 20-10-26 UPI Transaction Reference Number: 131593267069",
    "ref": "131593267069",
    "messageId": "1a158bf4b888fd00"
  }
},
{
  "id": "hdfc-20261021-c6ad430d92",
  "datetime": "2026-10-21T02:24:58+05:30",
  "amount": 918.1,
  "merchant": "**************payu@hdfcbank (WWW AIRTEL IN)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.918.10 is debited from your account ending 2851 towards VPA **************payu@hdfcbank (WWW AIRTEL IN) on 21-10-26. UPI transaction reference no.: 104287401022",
    "ref": "104287401022",
    "messageId": "1a15b18a4c3b861b"
  }
},
{
  "id": "hdfc-20261021-9aa806567f",
  "datetime": "2026-10-21T10:47:00+05:30",
  "amount": 160.0,
  "merchant": "*********o6qt@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.160.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********o6qt@ptys Date: 21-10-26 UPI Transaction Reference Number: 131628706653",
    "ref": "131628706653",
    "messageId": "1a15ce44d7e473eb"
  }
},
{
  "id": "hdfc-20261021-2fcbaa07d9",
  "datetime": "2026-10-21T21:35:24+05:30",
  "amount": 334.0,
  "merchant": "********lity@okpayaxis (Google India Digital Services Pvt Ltd)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.334.00 is debited from your account ending 2851 towards VPA ********lity@okpayaxis (Google India Digital Services Pvt Ltd) on 21-10-26. UPI transaction reference no.: 629444352465",
    "ref": "629444352465",
    "messageId": "1a15f35e73a8d9df"
  }
},
{
  "id": "hdfc-20261021-44b53685a3",
  "datetime": "2026-10-21T21:35:47+05:30",
  "amount": 362.0,
  "merchant": "********lity@okpayaxis (Google India Digital Services Pvt Ltd)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.362.00 is debited from your account ending 2851 towards VPA ********lity@okpayaxis (Google India Digital Services Pvt Ltd) on 21-10-26. UPI transaction reference no.: 131664511085",
    "ref": "131664511085",
    "messageId": "1a15f363de77ee9d"
  }
},
{
  "id": "icici-20261023-9c98d3abf7",
  "datetime": "2026-10-23T13:08:31+05:30",
  "amount": 2949.77,
  "merchant": "Reliance SMART",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 2949.77 on Oct 23, 2026 at 01:08:31. Info: Reliance SMART",
    "messageId": "1a167b29f121fed3"
  }
},
{
  "id": "icici-20261024-cb6c9a0555",
  "datetime": "2026-10-24T11:39:16+05:30",
  "amount": 2374.0,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 2374.00 on Oct 24, 2026 at 11:39:16. Info: AMAZON PAY IN E COMMERCE",
    "messageId": "1a16c873ee9f6589"
  }
},
{
  "id": "icici-20261024-3da3fe42c2",
  "datetime": "2026-10-24T14:18:57+05:30",
  "amount": 1.0,
  "merchant": "ZOMATO CYBS",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 1.00 on Oct 24, 2026 at 02:18:57. Info: ZOMATO CYBS",
    "messageId": "1a16d19705309900"
  }
},
{
  "id": "icici-20261024-81330489cb",
  "datetime": "2026-10-24T14:28:25+05:30",
  "amount": 349.64,
  "merchant": "ZOMATO CYBS",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 349.64 on Oct 24, 2026 at 02:28:25. Info: ZOMATO CYBS",
    "messageId": "1a16d222c208c352"
  }
},
{
  "id": "icici-20261024-f2c9d19f0c",
  "datetime": "2026-10-24T14:35:28+05:30",
  "amount": 217.09,
  "merchant": "ZOMATO CYBS",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 217.09 on Oct 24, 2026 at 02:35:28. Info: ZOMATO CYBS",
    "messageId": "1a16d2893278372a"
  }
},
{
  "id": "hdfc-20261024-627b5f6182",
  "datetime": "2026-10-24T15:49:29+05:30",
  "amount": 500.0,
  "merchant": "******ss-4@okhdfcbank (SIVARAJ K)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.500.00 is debited from your account ending 2851 towards VPA ******ss-4@okhdfcbank (SIVARAJ K) on 24-10-26. UPI transaction reference no.: 131789995520",
    "ref": "131789995520",
    "messageId": "1a16d6c42e7ef468"
  }
},
{
  "id": "icici-20261025-9d5347225b",
  "datetime": "2026-10-25T03:21:37+05:30",
  "amount": 1016.0,
  "merchant": "AMAZON (Amazon Utility, TNEB electricity)",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 1016.00 on Oct 25, 2026 at 03:21:37. Info: AMAZON",
    "messageId": "1a16fe61eddc6c6b"
  }
},
{
  "id": "hdfc-20261025-25929ec8df",
  "datetime": "2026-10-25T13:12:17+05:30",
  "amount": 1010.0,
  "merchant": "**************7675@pty (17170 Apollo Pharmacy)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "healthcare",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1010.00 is debited from your account ending 2851 towards VPA **************7675@pty (17170 Apollo Pharmacy) on 25-10-26. UPI transaction reference no.: 131832150568",
    "ref": "131832150568",
    "messageId": "1a17202b2aea44ea"
  }
},
{
  "id": "icici-20261025-fa160185e4",
  "datetime": "2026-10-25T19:03:17+05:30",
  "amount": 3939.52,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 3939.52 on Oct 25, 2026 at 07:03:17. Info: AMAZON PAY IN E COMMERCE",
    "messageId": "1a1734442aaef364"
  }
},
{
  "id": "hdfc-20261026-93095946a7",
  "datetime": "2026-10-26T14:21:16+05:30",
  "amount": 541.15,
  "merchant": "VERA KUMAARASWAMY AUTO",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Rs. 541.15 has been debited from your HDFC Bank Credit Card ending 8946 towards VERA KUMAARASWAMY AUTO on 26 Oct, 2026 at 14:21:16.",
    "messageId": "1a177685492a4158"
  }
},
{
  "id": "hdfc-20261026-ddc3f2776f",
  "datetime": "2026-10-26T14:28:59+05:30",
  "amount": 40.0,
  "merchant": "**********d312@okhdfcbank (RAJKUMAR S)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.40.00 is debited from your account ending 2851 towards VPA **********d312@okhdfcbank (RAJKUMAR S) on 26-10-26. UPI transaction reference no.: 131883974590",
    "ref": "131883974590",
    "messageId": "1a1776f4d0780710"
  }
},
{
  "id": "hdfc-20261026-cb7c06ece8",
  "datetime": "2026-10-26T19:40:19+05:30",
  "amount": 100.0,
  "merchant": "*********6bci@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********6bci@ptys Date: 26-10-26 UPI Transaction Reference Number: 131901629063",
    "ref": "131901629063",
    "messageId": "1a1788c573c1586d"
  }
},
{
  "id": "hdfc-20261027-3a7a48d6c3",
  "datetime": "2026-10-27T11:53:47+05:30",
  "amount": 1200.0,
  "merchant": "*********35-2@okhdfcbank (PRATHEBA M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1200.00 is debited from your account ending 2851 towards VPA *********35-2@okhdfcbank (PRATHEBA M) on 27-10-26. UPI transaction reference no.: 630052202041",
    "ref": "630052202041",
    "messageId": "1a17c079228dd3be"
  }
},
{
  "id": "hdfc-20261028-d8db123514",
  "datetime": "2026-10-28T10:19:08+05:30",
  "amount": 8.26,
  "merchant": "UTIITSL",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Rs. 8.26 has been debited from your HDFC Bank Credit Card ending 8946 towards UTIITSL on 28 Oct, 2026 at 10:19:08.",
    "messageId": "1a180d758208331b"
  }
},
{
  "id": "hdfc-20261028-6b7f3e12c1",
  "datetime": "2026-10-28T11:13:23+05:30",
  "amount": 180.0,
  "merchant": "******2310@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.180.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******2310@ybl Date: 28-10-26 UPI Transaction Reference Number: 131971409736",
    "ref": "131971409736",
    "messageId": "1a18108f20c0ef7c"
  }
},
{
  "id": "hdfc-20261028-55f6837c40",
  "datetime": "2026-10-28T11:38:29+05:30",
  "amount": 440.0,
  "merchant": "**************2530@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.440.00 has been debited from your RuPay Credit Card (ending 9381) Paid to **************2530@pty Date: 28-10-26 UPI Transaction Reference Number: 131972596205",
    "ref": "131972596205",
    "messageId": "1a1811febd928291"
  }
},
{
  "id": "hdfc-20261028-1b880187c2",
  "datetime": "2026-10-28T11:45:47+05:30",
  "amount": 80.0,
  "merchant": "*********2bet@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********2bet@ptys Date: 28-10-26 UPI Transaction Reference Number: 131972941888",
    "ref": "131972941888",
    "messageId": "1a181269ad174835"
  }
},
{
  "id": "icici-20261028-4ce384adf8",
  "datetime": "2026-10-28T13:40:27+05:30",
  "amount": 223.0,
  "merchant": "RAZ*Swiggy",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 223.00 on Oct 28, 2026 at 01:40:27. Info: RAZ*Swiggy",
    "messageId": "1a1818fd2ccc50f2"
  }
},
{
  "id": "hdfc-20261028-0ba24ef3a9",
  "datetime": "2026-10-28T16:35:40+05:30",
  "amount": 940.0,
  "merchant": "**************7675@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.940.00 has been debited from your RuPay Credit Card (ending 9381) Paid to **************7675@pty Date: 28-10-26 UPI Transaction Reference Number: 131986889754",
    "ref": "131986889754",
    "messageId": "1a1823008af77788"
  }
},
{
  "id": "icici-20261028-0e62ed273e",
  "datetime": "2026-10-28T21:09:41+05:30",
  "amount": 604.13,
  "merchant": "ZOMATO CYBS",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "INR 604.13 on Oct 28, 2026 at 09:09:41. Info: ZOMATO CYBS",
    "messageId": "1a1832b247efd70e"
  }
},
{
  "id": "hdfc-20261029-7939cdaa41",
  "datetime": "2026-10-29T13:32:53+05:30",
  "amount": 494.0,
  "merchant": "******0669@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.494.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******0669@ybl Date: 29-10-26 UPI Transaction Reference Number: 132028941033",
    "ref": "132028941033",
    "messageId": "1a186af06705b5a0"
  }
},
{
  "id": "hdfc-20261029-446e01c103",
  "datetime": "2026-10-29T13:35:31+05:30",
  "amount": 42.0,
  "merchant": "*********286a@sib (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.42.00 is debited from your account ending 2851 towards VPA *********286a@sib (NEW KEERTHI SUPER MARKET) on 29-10-26. UPI transaction reference no.: 132029074190",
    "ref": "132029074190",
    "messageId": "1a186b16b69195de"
  }
},
{
  "id": "hdfc-20261029-1db690eb13",
  "datetime": "2026-10-29T13:45:47+05:30",
  "amount": 1063.04,
  "merchant": "********aytm@hdfcbank (Zomato Media Private Limited)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.1063.04 is debited from your account ending 2851 towards VPA ********aytm@hdfcbank (Zomato Media Private Limited) on 29-10-26. UPI transaction reference no.: 630281296338",
    "ref": "630281296338",
    "messageId": "1a186bad5cd0260f"
  }
},
{
  "id": "hdfc-20261029-eea9a05d18",
  "datetime": "2026-10-29T21:11:02+05:30",
  "amount": 1623.6,
  "merchant": "BALAJI SERVICE STATION",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Rs. 1623.60 has been debited from your HDFC Bank Credit Card ending 8946 towards BALAJI SERVICE STATION on 29 Oct, 2026 at 21:11:02.",
    "messageId": "1a18852b8db566da"
  }
},
{
  "id": "hdfc-20261029-8a05bd956c",
  "datetime": "2026-10-29T21:41:03+05:30",
  "amount": 320.0,
  "merchant": "*********llcw@paytm",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Rs.320.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********llcw@paytm Date: 29-10-26 UPI Transaction Reference Number: 132057277719",
    "ref": "132057277719",
    "messageId": "1a1886df5f01e733"
  }
},
{
  "id": "hdfc-20261203-2f0b07b462",
  "datetime": "2026-12-03T11:08:09+05:30",
  "amount": 649.0,
  "merchant": "********payu@mairtel",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.649.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ********payu@mairtel Date: 03-12-26 UPI Transactio",
    "messageId": "1a23a6913586f336",
    "ref": "133681347320"
  }
},
{
  "id": "hdfc-20261203-1cad6b1b1d",
  "datetime": "2026-12-03T13:23:04+05:30",
  "amount": 567.7,
  "merchant": "KM PETRO FUELS",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 567.70 has been debited from your HDFC Bank Credit Card ending 8946 towards KM PETRO FUELS on 03 Dec, 2026 at 13:23:04. To check your available balance, outstanding amount, or view recent transactions, you may use: Mycards",
    "messageId": "1a23ae4aeb81862d"
  }
},
{
  "id": "icici-20261203-076d49e620",
  "datetime": "2026-12-03T13:45:37+05:30",
  "amount": 1848.0,
  "merchant": "BABYHUG MB 10404",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,848.00 on Dec 03, 2026 at 01:45:37. Info: BABYHUG MB 10404. The Available Credit Limit on your card is INR 59,616.90 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all",
    "messageId": "1a23af991d042ece"
  }
},
{
  "id": "hdfc-20261203-b351b89573",
  "datetime": "2026-12-03T14:28:32+05:30",
  "amount": 150.0,
  "merchant": "***********1181@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.150.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***********1181@pty Date: 03-12-26 UPI Transaction",
    "messageId": "1a23b2088585eeeb",
    "ref": "133690806270"
  }
},
{
  "id": "icici-20261203-9995154b42",
  "datetime": "2026-12-03T21:47:22+05:30",
  "amount": 793.0,
  "merchant": "SARAVANA STORES TEX",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 793.00 on Dec 03, 2026 at 09:47:22. Info: SARAVANA STORES TEX. The Available Credit Limit on your card is INR 58,823.90 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of al",
    "messageId": "1a23cb2e7de44d08"
  }
},
{
  "id": "hdfc-20261203-1f778cf562",
  "datetime": "2026-12-03T22:46:15+05:30",
  "amount": 160.0,
  "merchant": "*********kofb@pty (Vishal M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.160.00 is debited from your account ending 2851 towards VPA *********kofb@pty (Vishal M) on 03-12-26. UPI transaction reference no.: 133716267692. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll free): 180",
    "messageId": "1a23ce8321ba8038",
    "ref": "133716267692"
  }
},
{
  "id": "icici-20261204-3b66b55304",
  "datetime": "2026-12-04T12:30:05+05:30",
  "amount": 3802.0,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 3,802.00 on Dec 04, 2026 at 12:30:05. Info: AMAZON PAY IN E COMMERCE. The Available Credit Limit on your card is INR 55,021.90 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limit",
    "messageId": "1a23fdb68c2ad3e5"
  }
},
{
  "id": "icici-20261204-ff3d062dec",
  "datetime": "2026-12-04T13:49:22+05:30",
  "amount": 749.0,
  "merchant": "FIRSTCRY COIMBATORE KU",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 749.00 on Dec 04, 2026 at 01:49:22. Info: FIRSTCRY COIMBATORE KU. The Available Credit Limit on your card is INR 54,272.90 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of",
    "messageId": "1a240239f026bc4e"
  }
},
{
  "id": "hdfc-20261204-ca17682e4f",
  "datetime": "2026-12-04T14:03:24+05:30",
  "amount": 556.0,
  "merchant": "*********drm2@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.556.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********drm2@pty Date: 04-12-26 UPI Transaction R",
    "messageId": "1a2402fe39baed36",
    "ref": "133735010380"
  }
},
{
  "id": "hdfc-20261204-e5f0992218",
  "datetime": "2026-12-04T22:46:27+05:30",
  "amount": 300.0,
  "merchant": "***************.bqr@kotak (KOKKARKKO BRIYANI and FAST FOOD)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.300.00 is debited from your account ending 2851 towards VPA ***************.bqr@kotak (KOKKARKKO BRIYANI and FAST FOOD) on 04-12-26. UPI transaction reference no.: 133761639542. If you did not authorize this transaction, please report it immediately at: a.",
    "messageId": "1a2420ec7b9acd9c",
    "ref": "133761639542"
  }
},
{
  "id": "icici-20261205-ab1993d0b2",
  "datetime": "2026-12-05T13:47:20+05:30",
  "amount": 1002.91,
  "merchant": "Reliance SMART",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,002.91 on Dec 05, 2026 at 01:47:20. Info: Reliance SMART. The Available Credit Limit on your card is INR 53,269.99 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all t",
    "messageId": "1a245479957e96cf"
  }
},
{
  "id": "hdfc-20261205-4b2646d292",
  "datetime": "2026-12-05T15:17:35+05:30",
  "amount": 1893.0,
  "merchant": "***************.rzp@rxaxis (ANVESHANA)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.1893.00 is debited from your account ending 2851 towards VPA ***************.rzp@rxaxis (ANVESHANA) on 05-12-26. UPI transaction reference no.: 133784585474. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll",
    "messageId": "1a2459a2b6d80c76",
    "ref": "133784585474"
  }
},
{
  "id": "hdfc-20261205-4d9a2089b7",
  "datetime": "2026-12-05T21:25:20+05:30",
  "amount": 30.0,
  "merchant": "*********s8z8@pty (AZARUDEEN S)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.30.00 is debited from your account ending 2851 towards VPA *********s8z8@pty (AZARUDEEN S) on 05-12-26. UPI transaction reference no.: 670529273971. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll free): 1",
    "messageId": "1a246ead954d2d1e",
    "ref": "670529273971"
  }
},
{
  "id": "manual-emi-20261206-hdfc",
  "datetime": "2026-12-06T09:00:00+05:30",
  "amount": 23857.0,
  "merchant": "HDFC EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring HDFC EMI Rs.23857 on 6th"
  }
},
{
  "id": "hdfc-20261206-e2206a9e45",
  "datetime": "2026-12-06T12:25:15+05:30",
  "amount": 15.0,
  "merchant": "*************lity@ptybl (Jio Prepaid Recharges)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.15.00 is debited from your account ending 2851 towards VPA *************lity@ptybl (Jio Prepaid Recharges) on 06-12-26. UPI transaction reference no.: 634072245279. If you did not authorize this transaction, please report it immediately at: a. When in Indi",
    "messageId": "1a24a22c0efabe21",
    "ref": "634072245279"
  }
},
{
  "id": "hdfc-20261206-388f784001",
  "datetime": "2026-12-06T13:10:08+05:30",
  "amount": 100.0,
  "merchant": "******5421@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******5421@ybl Date: 06-12-26 UPI Transaction Refe",
    "messageId": "1a24a4bdb4f1c817",
    "ref": "634008851310"
  }
},
{
  "id": "hdfc-20261206-16c0cf5abe",
  "datetime": "2026-12-06T15:51:34+05:30",
  "amount": 2600.0,
  "merchant": "*********2111@axl (SOUNDARRAJ R)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.2600.00 is debited from your account ending 2851 towards VPA *********2111@axl (SOUNDARRAJ R) on 06-12-26. UPI transaction reference no.: 634025341109. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll free)",
    "messageId": "1a24adfa718cc080",
    "ref": "634025341109"
  }
},
{
  "id": "hdfc-20261206-7d93c983dc",
  "datetime": "2026-12-06T21:06:59+05:30",
  "amount": 80.0,
  "merchant": "******4941@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******4941@ybl Date: 06-12-26 UPI Transaction Refer",
    "messageId": "1a24c0067b64429a",
    "ref": "634003078804"
  }
},
{
  "id": "hdfc-20261206-479cb9f5d1",
  "datetime": "2026-12-06T21:08:01+05:30",
  "amount": 30.0,
  "merchant": "******1898@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.30.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******1898@ybl Date: 06-12-26 UPI Transaction Refer",
    "messageId": "1a24c0159e18b997",
    "ref": "634020085902"
  }
},
{
  "id": "hdfc-20261206-146b21f5d1",
  "datetime": "2026-12-06T21:08:53+05:30",
  "amount": 20.0,
  "merchant": "*********0akf@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********0akf@pty Date: 06-12-26 UPI Transaction Re",
    "messageId": "1a24c0228b6a70ab",
    "ref": "634076886185"
  }
},
{
  "id": "hdfc-20261206-3baf6976c7",
  "datetime": "2026-12-06T21:09:31+05:30",
  "amount": 120.0,
  "merchant": "*********0akf@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.120.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********0akf@pty Date: 06-12-26 UPI Transaction R",
    "messageId": "1a24c02bda62bc23",
    "ref": "634094377153"
  }
},
{
  "id": "hdfc-20261206-d5084a16f5",
  "datetime": "2026-12-06T21:10:56+05:30",
  "amount": 20.0,
  "merchant": "******7581@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******7581@ybl Date: 06-12-26 UPI Transaction Refer",
    "messageId": "1a24c040b845786a",
    "ref": "634022393045"
  }
},
{
  "id": "hdfc-20261206-f687a7252d",
  "datetime": "2026-12-06T21:12:08+05:30",
  "amount": 155.0,
  "merchant": "***************8122@yesbankltd",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.155.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***************8122@yesbankltd Date: 06-12-26 UPI ",
    "messageId": "1a24c05233976269",
    "ref": "634048080876"
  }
},
{
  "id": "hdfc-20261206-8d6a8b23e5",
  "datetime": "2026-12-06T21:15:11+05:30",
  "amount": 100.0,
  "merchant": "******7581@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******7581@ybl Date: 06-12-26 UPI Transaction Refe",
    "messageId": "1a24c07f06e060c7",
    "ref": "634078478580"
  }
},
{
  "id": "hdfc-20261206-c57663b751",
  "datetime": "2026-12-06T21:26:23+05:30",
  "amount": 1623.6,
  "merchant": "BALAJI SERVICE STATION",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 1623.60 has been debited from your HDFC Bank Credit Card ending 8946 towards BALAJI SERVICE STATION on 06 Dec, 2026 at 21:26:23. To check your available balance, outstanding amount, or view recent transactions, you may use",
    "messageId": "1a24c124e3e85ac9"
  }
},
{
  "id": "hdfc-20261206-ad669c8288",
  "datetime": "2026-12-06T21:33:48+05:30",
  "amount": 80.0,
  "merchant": "******1205@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******1205@ybl Date: 06-12-26 UPI Transaction Refer",
    "messageId": "1a24c1901686b22a",
    "ref": "634074683649"
  }
},
{
  "id": "hdfc-20261206-62c40b209b",
  "datetime": "2026-12-06T21:40:26+05:30",
  "amount": 20.0,
  "merchant": "*********38jj@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********38jj@pty Date: 06-12-26 UPI Transaction Re",
    "messageId": "1a24c1f097de0ab7",
    "ref": "634090084447"
  }
},
{
  "id": "hdfc-20261206-2a1007abdb",
  "datetime": "2026-12-06T21:44:24+05:30",
  "amount": 70.0,
  "merchant": "******1205@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.70.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******1205@ybl Date: 06-12-26 UPI Transaction Refer",
    "messageId": "1a24c22ab4522802",
    "ref": "634091479939"
  }
},
{
  "id": "hdfc-20261206-63e43c1a2e",
  "datetime": "2026-12-06T21:54:53+05:30",
  "amount": 40.0,
  "merchant": "******3665@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******3665@ybl Date: 06-12-26 UPI Transaction Refer",
    "messageId": "1a24c2c49ed21ba8",
    "ref": "634093786705"
  }
},
{
  "id": "manual-emi-20261207-pratheba-hdfc",
  "datetime": "2026-12-07T09:00:00+05:30",
  "amount": 25408.0,
  "merchant": "Pratheba HDFC loan EMI",
  "bank": "HDFC",
  "paymentMethod": "emi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "manual",
    "subject": "SMS-only EMI (not in mail)",
    "snippet": "Recurring Pratheba HDFC loan EMI Rs.25408 on 7th"
  }
},
{
  "id": "hdfc-20261207-cb0075cae8",
  "datetime": "2026-12-07T10:50:20+05:30",
  "amount": 49.0,
  "merchant": "*********************.rzp@rxairtel",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.49.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********************.rzp@rxairtel Date: 07-12-26 U",
    "messageId": "1a24ef234a48c401",
    "ref": "670741421626"
  }
},
{
  "id": "hdfc-20261207-516837ab2f",
  "datetime": "2026-12-07T12:41:49+05:30",
  "amount": 944.13,
  "merchant": "*********************.rzp@rxairtel (Readylink Internet)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.944.13 is debited from your account ending 2851 towards VPA *********************.rzp@rxairtel (Readylink Internet) on 07-12-26. UPI transaction reference no.: 670781525249. If you did not authorize this transaction, please report it immediately at: a. Whe",
    "messageId": "1a24f5849b7bd4d6",
    "ref": "670781525249"
  }
},
{
  "id": "hdfc-20261208-b37e7db131",
  "datetime": "2026-12-08T01:21:21+05:30",
  "amount": 137.4,
  "merchant": "RAZ*Hostinger",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 137.40 has been debited from your HDFC Bank Credit Card ending 8946 towards RAZ*Hostinger on 08 Dec, 2026 at 01:21:21. To check your available balance, outstanding amount, or view recent transactions, you may use: Mycards:",
    "messageId": "1a2520fc32e9587c"
  }
},
{
  "id": "icici-20261208-62ec3f4eaf",
  "datetime": "2026-12-08T11:40:47+05:30",
  "amount": 1636.0,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,636.00 on Dec 08, 2026 at 11:40:47. Info: AMAZON PAY IN E COMMERCE. The Available Credit Limit on your card is INR 51,633.99 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limit",
    "messageId": "1a25446ca40cdd3f"
  }
},
{
  "id": "icici-20261209-38df592f65",
  "datetime": "2026-12-09T11:53:21+05:30",
  "amount": 4266.04,
  "merchant": "FIRSTCRYBABY",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 4,266.04 on Dec 09, 2026 at 11:53:21. Info: FIRSTCRYBABY. The Available Credit Limit on your card is INR 47,367.95 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all the",
    "messageId": "1a25978a768e1eeb"
  }
},
{
  "id": "hdfc-20261209-e6113d4671",
  "datetime": "2026-12-09T12:18:03+05:30",
  "amount": 1260.0,
  "merchant": "Commissionerate of Mun",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 1260.00 has been debited from your HDFC Bank Credit Card ending 8946 towards Commissionerate of Mun on 09 Dec, 2026 at 12:18:03. To check your available balance, outstanding amount, or view recent transactions, you may use",
    "messageId": "1a2598f563a1ea75"
  }
},
{
  "id": "hdfc-20261209-9010962b91",
  "datetime": "2026-12-09T16:20:09+05:30",
  "amount": 100.0,
  "merchant": "********aytm@hdfcbank",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ********aytm@hdfcbank Date: 09-12-26 UPI Transacti",
    "messageId": "1a25a6ce75cbfbaf",
    "ref": "634355019329"
  }
},
{
  "id": "hdfc-20261209-ea25c9fcd7",
  "datetime": "2026-12-09T16:22:52+05:30",
  "amount": 125.0,
  "merchant": "*********ty0e@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.125.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********ty0e@pty Date: 09-12-26 UPI Transaction R",
    "messageId": "1a25a6f5ddc75104",
    "ref": "634311827930"
  }
},
{
  "id": "hdfc-20261210-5bae59769f",
  "datetime": "2026-12-10T07:39:19+05:30",
  "amount": 3966.65,
  "merchant": "Acko General Insurance",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 3966.65 has been debited from your HDFC Bank Credit Card ending 8946 towards ACKO COM CYBS SI on 10 Dec, 2026 at 07:39:19. To check your available balance, outstanding amount, or view recent transactions, you may use: Myca",
    "messageId": "1a25db67e92e3c52"
  }
},
{
  "id": "hdfc-20261210-3e6e067a08",
  "datetime": "2026-12-10T10:49:28+05:30",
  "amount": 50.0,
  "merchant": "***************8667@pineaxis (SUPER SARAVANA STORES TEX)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.50.00 is debited from your account ending 2851 towards VPA ***************8667@pineaxis (SUPER SARAVANA STORES TEX) on 10-12-26. UPI transaction reference no.: 671011989782. If you did not authorize this transaction, please report it immediately at: a. Whe",
    "messageId": "1a25e64850beed23",
    "ref": "671011989782"
  }
},
{
  "id": "icici-20261210-ec2fea4096",
  "datetime": "2026-12-10T11:43:33+05:30",
  "amount": 1465.0,
  "merchant": "SARAVANA STORES TEX",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,465.00 on Dec 10, 2026 at 11:43:33. Info: SARAVANA STORES TEX. The Available Credit Limit on your card is INR 45,902.95 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of ",
    "messageId": "1a25e960bc2add8c"
  }
},
{
  "id": "hdfc-20261210-b1a2cd99a1",
  "datetime": "2026-12-10T12:11:50+05:30",
  "amount": 200.0,
  "merchant": "T SANTHAMANI AGENCIES",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 200.00 has been debited from your HDFC Bank Credit Card ending 8946 towards T SANTHAMANI AGENCIES on 10 Dec, 2026 at 12:11:50 . To check your available balance, outstanding amount, or view recent transactions, you may use:",
    "messageId": "1a25eaffa7f24da0"
  }
},
{
  "id": "hdfc-20261210-164080b57d",
  "datetime": "2026-12-10T12:18:23+05:30",
  "amount": 50.0,
  "merchant": "*********nos8@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********nos8@ptys Date: 10-12-26 UPI Transaction ",
    "messageId": "1a25eb5e2a8bd803",
    "ref": "671015621536"
  }
},
{
  "id": "hdfc-20261210-d6b25b65ca",
  "datetime": "2026-12-10T18:53:44+05:30",
  "amount": 1.0,
  "merchant": "*********35-3@okaxis (pradeepab35-3@okaxis)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.1.00 is debited from your account ending 2851 towards VPA *********35-3@okaxis (pradeepab35-3@okaxis) on 10-12-26. UPI transaction reference no.: 671051686368. If you did not authorize this transaction, please report it immediately at: a. When in India (To",
    "messageId": "1a2601fd87a5d4ff",
    "ref": "671051686368"
  }
},
{
  "id": "hdfc-20261210-e34a6b5662",
  "datetime": "2026-12-10T18:54:55+05:30",
  "amount": 40000.0,
  "merchant": "*********35-3@okaxis (pradeepab35-3@okaxis)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.40000.00 is debited from your account ending 2851 towards VPA *********35-3@okaxis (pradeepab35-3@okaxis) on 10-12-26. UPI transaction reference no.: 671039762362. If you did not authorize this transaction, please report it immediately at: a. When in India",
    "messageId": "1a26020f82e1974f",
    "ref": "671039762362"
  }
},
{
  "id": "icici-20261210-f908d3cd5e",
  "datetime": "2026-12-10T20:37:39+05:30",
  "amount": 649.0,
  "merchant": "UPI-634423267015-SWIGGY I",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX0008 has been used for a transaction of INR 649.00 on Dec 10, 2026 at 08:37:39. Info: UPI-634423267015-SWIGGY I. The Available Credit Limit on your card is INR 45,253.95 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits",
    "messageId": "1a2607f254ff226e"
  }
},
{
  "id": "hdfc-20261210-6838a08481",
  "datetime": "2026-12-10T20:44:51+05:30",
  "amount": 1885.0,
  "merchant": "*************44-1@okicici (KARTHIK M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.1885.00 is debited from your account ending 2851 towards VPA *************44-1@okicici (KARTHIK M) on 10-12-26. UPI transaction reference no.: 671023694009. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll ",
    "messageId": "1a260859cb6ebec6",
    "ref": "671023694009"
  }
},
{
  "id": "icici-20261210-d0a56997a3",
  "datetime": "2026-12-10T22:30:26+05:30",
  "amount": 1950.0,
  "merchant": "UPI-634443266193-Mobile M",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX0008 has been used for a transaction of INR 1,950.00 on Dec 10, 2026 at 10:30:26. Info: UPI-634443266193-Mobile M. The Available Credit Limit on your card is INR 43,303.95 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limi",
    "messageId": "1a260e66d0a17338"
  }
},
{
  "id": "hdfc-20261210-3d557b7ab3",
  "datetime": "2026-12-10T23:00:27+05:30",
  "amount": 180.0,
  "merchant": "*********kofb@pty (Vishal M)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.180.00 is debited from your account ending 2851 towards VPA *********kofb@pty (Vishal M) on 10-12-26. UPI transaction reference no.: 671003390276. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll free): 180",
    "messageId": "1a26101b98aed45f",
    "ref": "671003390276"
  }
},
{
  "id": "icici-20261211-3f85c16b07",
  "datetime": "2026-12-11T15:19:50+05:30",
  "amount": 184.6,
  "merchant": "GPAY UTILITIES",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 184.60 on Dec 11, 2026 at 03:19:50. Info: GPAY UTILITIES. The Available Credit Limit on your card is INR 43,119.35 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all the",
    "messageId": "1a264827750c87b1"
  }
},
{
  "id": "icici-20261211-60d780aa48",
  "datetime": "2026-12-11T15:20:28+05:30",
  "amount": 147.3,
  "merchant": "GPAY UTILITIES",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 147.30 on Dec 11, 2026 at 03:20:28. Info: GPAY UTILITIES. The Available Credit Limit on your card is INR 42,972.05 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all the",
    "messageId": "1a264830416ee912"
  }
},
{
  "id": "icici-20261211-cbd150ba4a",
  "datetime": "2026-12-11T15:25:15+05:30",
  "amount": 971.0,
  "merchant": "AMAZON PAY IN UTILITY",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 971.00 on Dec 11, 2026 at 03:25:15. Info: AMAZON PAY IN UTILITY. The Available Credit Limit on your card is INR 42,001.05 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of ",
    "messageId": "1a2648773cc505d4"
  }
},
{
  "id": "hdfc-20261212-3e2cae205d",
  "datetime": "2026-12-12T02:38:35+05:30",
  "amount": 199.0,
  "merchant": "***********payu@hdfcbank (NETFLIX COM)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "leisure",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.199.00 is debited from your account ending 2851 towards VPA ***********payu@hdfcbank (NETFLIX COM) on 12-12-26. UPI transaction reference no.: 104689176905. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll ",
    "messageId": "1a266efcbd37ff96",
    "ref": "104689176905"
  }
},
{
  "id": "hdfc-20261212-4c9946cbe8",
  "datetime": "2026-12-12T14:21:26+05:30",
  "amount": 200.58,
  "merchant": "**************7675@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.200.58 has been debited from your RuPay Credit Card (ending 9381) Paid to **************7675@pty Date: 12-12-26 UPI Transac",
    "messageId": "1a26973472309e95",
    "ref": "671282262312"
  }
},
{
  "id": "hdfc-20261212-3179622b17",
  "datetime": "2026-12-12T18:44:29+05:30",
  "amount": 360.0,
  "merchant": "*********k96u@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.360.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********k96u@pty Date: 12-12-26 UPI Transaction ",
    "messageId": "1a26a641f4e121f7",
    "ref": "634672604452"
  }
},
{
  "id": "hdfc-20261212-e4afff0e3d",
  "datetime": "2026-12-12T18:46:05+05:30",
  "amount": 60.0,
  "merchant": "*********k96u@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********k96u@pty Date: 12-12-26 UPI Transaction R",
    "messageId": "1a26a659563b1afe",
    "ref": "634654502934"
  }
},
{
  "id": "hdfc-20261212-c4ec3479c5",
  "datetime": "2026-12-12T19:22:01+05:30",
  "amount": 30.0,
  "merchant": "******8462@ybl (J SATHEESKUMAR)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.30.00 is debited from your account ending 2851 towards VPA ******8462@ybl (J SATHEESKUMAR) on 12-12-26. UPI transaction reference no.: 634667218042. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll free): 1",
    "messageId": "1a26a867e7fa8aad",
    "ref": "634667218042"
  }
},
{
  "id": "hdfc-20261212-60171ebb8c",
  "datetime": "2026-12-12T23:39:41+05:30",
  "amount": 99.0,
  "merchant": "*********1.bd@axisbank (Google Play)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "leisure",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.99.00 is debited from your account ending 2851 towards VPA *********1.bd@axisbank (Google Play) on 12-12-26. UPI transaction reference no.: 894879153466. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll fre",
    "messageId": "1a26b726fb4ccd52",
    "ref": "894879153466"
  }
},
{
  "id": "hdfc-20261213-20e2e2ff78",
  "datetime": "2026-12-13T11:46:11+05:30",
  "amount": 796.0,
  "merchant": "*********286a@sib (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.796.00 is debited from your account ending 2851 towards VPA *********286a@sib (NEW KEERTHI SUPER MARKET) on 13-12-26. UPI transaction reference no.: 671322109990. If you did not authorize this transaction, please report it immediately at: a. When in India ",
    "messageId": "1a26e0b80b615373",
    "ref": "671322109990"
  }
},
{
  "id": "hdfc-20261213-ad5e595d20",
  "datetime": "2026-12-13T11:47:39+05:30",
  "amount": 57.0,
  "merchant": "******0669@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.57.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******0669@ybl Date: 13-12-26 UPI Transaction Refe",
    "messageId": "1a26e0cdf3df8e10",
    "ref": "634709879942"
  }
},
{
  "id": "hdfc-20261213-690c04af2b",
  "datetime": "2026-12-13T12:06:52+05:30",
  "amount": 360.0,
  "merchant": "******5421@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.360.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******5421@ybl Date: 13-12-26 UPI Transaction Ref",
    "messageId": "1a26e1e6a81e3728",
    "ref": "634740560690"
  }
},
{
  "id": "hdfc-20261213-27d326f93f",
  "datetime": "2026-12-13T20:12:02+05:30",
  "amount": 50.0,
  "merchant": "*********qe2r@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********qe2r@pty Date: 13-12-26 UPI Transaction R",
    "messageId": "1a26fda9ff7b9b1c",
    "ref": "671390430651"
  }
},
{
  "id": "hdfc-20261213-2b91e2aa05",
  "datetime": "2026-12-13T20:14:26+05:30",
  "amount": 60.0,
  "merchant": "******7011@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******7011@ybl Date: 13-12-26 UPI Transaction Refe",
    "messageId": "1a26fdcc8d01d149",
    "ref": "671350326576"
  }
},
{
  "id": "hdfc-20261213-29e3e4a1dd",
  "datetime": "2026-12-13T20:15:22+05:30",
  "amount": 20.0,
  "merchant": "*********07tv@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********07tv@pty Date: 13-12-26 UPI Transaction R",
    "messageId": "1a26fddadd61cc55",
    "ref": "671367242120"
  }
},
{
  "id": "hdfc-20261213-ab6ccf24f2",
  "datetime": "2026-12-13T20:17:06+05:30",
  "amount": 60.0,
  "merchant": "******0847@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******0847@ybl Date: 13-12-26 UPI Transaction Refe",
    "messageId": "1a26fdf44134ef46",
    "ref": "671331832796"
  }
},
{
  "id": "hdfc-20261213-937421649d",
  "datetime": "2026-12-13T20:19:54+05:30",
  "amount": 50.0,
  "merchant": "************2654@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************2654@okbizaxis Date: 13-12-26 UPI Tran",
    "messageId": "1a26fe1d65dca613",
    "ref": "671373641811"
  }
},
{
  "id": "hdfc-20261213-58bc3462c3",
  "datetime": "2026-12-13T20:20:33+05:30",
  "amount": 30.0,
  "merchant": "*********o9et@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.30.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********o9et@pty Date: 13-12-26 UPI Transaction R",
    "messageId": "1a26fe267163d2e4",
    "ref": "671337651778"
  }
},
{
  "id": "hdfc-20261213-3ec5cb1fc8",
  "datetime": "2026-12-13T20:25:30+05:30",
  "amount": 150.0,
  "merchant": "***************8122@yesbankltd",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.150.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***************8122@yesbankltd Date: 13-12-26 UPI",
    "messageId": "1a26fe6ef6665943",
    "ref": "671397143391"
  }
},
{
  "id": "hdfc-20261213-732c5fda98",
  "datetime": "2026-12-13T20:27:36+05:30",
  "amount": 80.0,
  "merchant": "******2856@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******2856@ybl Date: 13-12-26 UPI Transaction Refe",
    "messageId": "1a26fe8e546c1a0c",
    "ref": "671333637859"
  }
},
{
  "id": "hdfc-20261213-dbbc4e91fa",
  "datetime": "2026-12-13T20:29:00+05:30",
  "amount": 80.0,
  "merchant": "******5413@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******5413@ybl Date: 13-12-26 UPI Transaction Refe",
    "messageId": "1a26fea28fb41f23",
    "ref": "671371333288"
  }
},
{
  "id": "hdfc-20261213-e6a023285e",
  "datetime": "2026-12-13T20:30:06+05:30",
  "amount": 120.0,
  "merchant": "******2871@ibl (KAVITHA SELVAM)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.120.00 is debited from your account ending 2851 towards VPA ******2871@ibl (KAVITHA SELVAM) on 13-12-26. UPI transaction reference no.: 671314330012. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll free): ",
    "messageId": "1a26feb2a423d37f",
    "ref": "671314330012"
  }
},
{
  "id": "hdfc-20261213-10748aa1e6",
  "datetime": "2026-12-13T20:43:57+05:30",
  "amount": 70.0,
  "merchant": "*********61qz@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.70.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********61qz@ptys Date: 13-12-26 UPI Transaction ",
    "messageId": "1a26ff7d6672b99e",
    "ref": "671317339848"
  }
},
{
  "id": "hdfc-20261213-c591bb8f86",
  "datetime": "2026-12-13T21:01:09+05:30",
  "amount": 525.65,
  "merchant": "************2-01@jiopay",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.525.65 has been debited from your RuPay Credit Card (ending 9381) Paid to ************2-01@jiopay Date: 13-12-26 UPI Transa",
    "messageId": "1a270078c87fdba6",
    "ref": "671329349865"
  }
},
{
  "id": "hdfc-20261214-38c4b803c6",
  "datetime": "2026-12-14T12:19:41+05:30",
  "amount": 20.0,
  "merchant": "***************0190@hdfcbank",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***************0190@hdfcbank Date: 14-12-26 UPI Tr",
    "messageId": "1a27350867e30be6",
    "ref": "671458891697"
  }
},
{
  "id": "icici-20261214-ac692748a0",
  "datetime": "2026-12-14T12:48:14+05:30",
  "amount": 440.0,
  "merchant": "MOTHER HOOD",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "healthcare",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 440.00 on Dec 14, 2026 at 12:48:14. Info: MOTHER HOOD. The Available Credit Limit on your card is INR 42,153.70 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all the Cr",
    "messageId": "1a2736b5837bd94e"
  }
},
{
  "id": "icici-20261214-eb6b247fad",
  "datetime": "2026-12-14T13:05:21+05:30",
  "amount": 2502.0,
  "merchant": "MOTHER HOOD",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "healthcare",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 2,502.00 on Dec 14, 2026 at 01:05:21. Info: MOTHER HOOD. The Available Credit Limit on your card is INR 39,651.70 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all the ",
    "messageId": "1a2737aed910ac13"
  }
},
{
  "id": "hdfc-20261214-0ea86a875c",
  "datetime": "2026-12-14T14:11:36+05:30",
  "amount": 224.04,
  "merchant": "**************7675@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.224.04 has been debited from your RuPay Credit Card (ending 9381) Paid to **************7675@pty Date: 14-12-26 UPI Transac",
    "messageId": "1a273b70485d955f",
    "ref": "634821710784"
  }
},
{
  "id": "hdfc-20261214-577d57aa94",
  "datetime": "2026-12-14T14:22:41+05:30",
  "amount": 52.0,
  "merchant": "*********************3312@fbpe",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.52.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********************3312@fbpe Date: 14-12-26 UPI ",
    "messageId": "1a273c127aa5dcbc",
    "ref": "634821302902"
  }
},
{
  "id": "hdfc-20261215-bf57da2974",
  "datetime": "2026-12-15T02:12:40+05:30",
  "amount": 820.89,
  "merchant": "WWW AIRTEL IN SI (Airtel Autopay)",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 820.89 has been debited from your HDFC Bank Credit Card ending 8946 towards WWW AIRTEL IN SI on 15 Dec, 2026 at 02:12:40 . To check your available balance, outstanding amount, or view recent transactions, you may use: Myca",
    "messageId": "1a2764b38f020185"
  }
},
{
  "id": "icici-20261215-975c66a258",
  "datetime": "2026-12-15T21:59:09+05:30",
  "amount": 5310.0,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 5,310.00 on Dec 15, 2026 at 09:59:09. Info: AMAZON PAY IN E COMMERCE. The Available Credit Limit on your card is INR 34,341.70 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limit",
    "messageId": "1a27a8a3faa0d97a"
  }
},
{
  "id": "hdfc-20261216-521d3f3039",
  "datetime": "2026-12-16T15:24:09+05:30",
  "amount": 3127.0,
  "merchant": "********8160@fbl (BAJRANG ENTERPRISES)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.3127.00 is debited from your account ending 2851 towards VPA ********8160@fbl (BAJRANG ENTERPRISES) on 16-12-26. UPI transaction reference no.: 635036446418. If you did not authorize this transaction, please report it immediately at: a. When in India (Toll",
    "messageId": "1a27e4627fdc695e",
    "ref": "635036446418"
  }
},
{
  "id": "hdfc-20261216-ae50e2c210",
  "datetime": "2026-12-16T20:53:18+05:30",
  "amount": 120.0,
  "merchant": "******6512@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.120.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******6512@ybl Date: 16-12-26 UPI Transaction Ref",
    "messageId": "1a27f737c37456d8",
    "ref": "259500041915"
  }
},
{
  "id": "hdfc-20261216-c4954da94b",
  "datetime": "2026-12-16T23:14:07+05:30",
  "amount": 159.0,
  "merchant": "********cafe@rbl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.159.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ********cafe@rbl Date: 16-12-26 UPI Transaction R",
    "messageId": "1a27ff469c52a024",
    "ref": "233300053106"
  }
},
{
  "id": "icici-20261217-d5dc85ee62",
  "datetime": "2026-12-17T13:11:50+05:30",
  "amount": 1546.0,
  "merchant": "NEW KEERTHI SUPER MARK",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,546.00 on Dec 17, 2026 at 01:11:50. Info: NEW KEERTHI SUPER MARK. The Available Credit Limit on your card is INR 30,013.52 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits ",
    "messageId": "1a282f390154fa63"
  }
},
{
  "id": "hdfc-20261217-3fdbf59f97",
  "datetime": "2026-12-17T13:12:56+05:30",
  "amount": 46.0,
  "merchant": "******0669@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer , Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.46.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******0669@ybl Date: 17-12-26 UPI Transaction Refe",
    "messageId": "1a282f45bc16f935",
    "ref": "244700093243"
  }
},
{
  "id": "hdfc-20261217-09a8095d13",
  "datetime": "2026-12-17T15:20:12+05:30",
  "amount": 106.9,
  "merchant": "*************************8107@hdfcbank (PROTEAN EGOV TECHNOLOGIES LIMITED PAN SG 1434)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.106.90 is debited from your account ending 2851 towards VPA *************************8107@hdfcbank (PROTEAN EGOV TECHNOLOGIES LIMITED PAN SG 1434) on 17-12-26. UPI transaction reference no.: 291900109222. If you did not authorize this transaction, please r",
    "messageId": "1a28368e192322f0",
    "ref": "291900109222"
  }
},
{
  "id": "hdfc-20261217-995224e13f",
  "datetime": "2026-12-17T15:33:00+05:30",
  "amount": 106.9,
  "merchant": "************desk@hdfcbank (UTIITSL BILLDESK)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.106.90 is debited from your account ending 2851 towards VPA ************desk@hdfcbank (UTIITSL BILLDESK) on 17-12-26. UPI transaction reference no.: 671715714666. If you did not authorize this transaction, please report it immediately at: a. When in India ",
    "messageId": "1a2837494c9c798a",
    "ref": "671715714666"
  }
},
{
  "id": "icici-20261217-7a36f93d67",
  "datetime": "2026-12-17T20:16:20+05:30",
  "amount": 1490.0,
  "merchant": "GOOGLEPLAY",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "leisure",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,490.00 on Dec 17, 2026 at 08:16:20. Info: GOOGLEPLAY. The Available Credit Limit on your card is INR 28,523.52 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of all the C",
    "messageId": "1a284789038f3c41"
  }
},
{
  "id": "hdfc-20261219-d603ee829f",
  "datetime": "2026-12-19T12:51:43+05:30",
  "amount": 106.9,
  "merchant": "*************************8107@hdfcbank (PROTEAN EGOV TECHNOLOGIES LIMITED PAN SG 1434)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.106.90 is debited from your account ending 2851 towards VPA *************************8107@hdfcbank (PROTEAN EGOV TECHNOLOGIES LIMITED PAN SG 1434) on 19-12-26. UPI transaction reference no.: 635331471487.",
    "messageId": "1a28d2da94bb5429",
    "ref": "635331471487"
  }
},
{
  "id": "hdfc-20261219-2bd4dea858",
  "datetime": "2026-12-19T20:10:27+05:30",
  "amount": 300.0,
  "merchant": "******4110@ybl (RAJU BAI BANJARA WO RAJENDRA SINGH)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.300.00 is debited from your account ending 2851 towards VPA ******4110@ybl (RAJU BAI BANJARA WO RAJENDRA SINGH) on 19-12-26. UPI transaction reference no.: 249000380722.",
    "messageId": "1a28ebf5401dbc8e",
    "ref": "249000380722"
  }
},
{
  "id": "hdfc-20261219-5768677b54",
  "datetime": "2026-12-19T20:15:27+05:30",
  "amount": 1624.5,
  "merchant": "K RANGASWAMY NAIDU SON",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 1624.50 has been debited from your HDFC Bank Credit Card ending 8946 towards K RANGASWAMY NAIDU SON on 19 Dec, 2026 at 20:15:27.",
    "messageId": "1a28ec3fdba4d130"
  }
},
{
  "id": "icici-20261219-4e912fcaf3",
  "datetime": "2026-12-19T22:27:12+05:30",
  "amount": 1856.0,
  "merchant": "KADARKARAI FAMILY RESTA",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,856.00 on Dec 19, 2026 at 10:27:12. Info: KADARKARAI FAMILY RESTA. The Available Credit Limit on your card is INR 26,667.52 and Total Credit Limit is INR 3,40,000.00.",
    "messageId": "1a28f3d4ad1eb010"
  }
},
{
  "id": "hdfc-20261220-bca800365e",
  "datetime": "2026-12-20T14:40:30+05:30",
  "amount": 220.0,
  "merchant": "******7964@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.220.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******7964@ybl Date: 20-12-26 ",
    "messageId": "1a292b79b24906a5",
    "ref": "231300448632"
  }
},
{
  "id": "hdfc-20261220-eda32bc004",
  "datetime": "2026-12-20T14:45:15+05:30",
  "amount": 170.0,
  "merchant": "****************6263@yesbankltd",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.170.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ****************6263@yesbanklt",
    "messageId": "1a292bbf80335132",
    "ref": "275100449206"
  }
},
{
  "id": "hdfc-20261220-92e476d305",
  "datetime": "2026-12-20T14:54:17+05:30",
  "amount": 266.57,
  "merchant": "************1-01@jiopay",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.266.57 has been debited from your RuPay Credit Card (ending 9381) Paid to ************1-01@jiopay Date: ",
    "messageId": "1a292c439c3e2940",
    "ref": "253100450581"
  }
},
{
  "id": "hdfc-20261220-d9c643dbf3",
  "datetime": "2026-12-20T14:57:06+05:30",
  "amount": 73.0,
  "merchant": "****angl@sib",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.73.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ****angl@sib Date: 20-12-26 UPI",
    "messageId": "1a292c6cd833927b",
    "ref": "240100450780"
  }
},
{
  "id": "hdfc-20261220-8d84dbeabd",
  "datetime": "2026-12-20T15:02:34+05:30",
  "amount": 100.0,
  "merchant": "******4028@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******4028@ybl Date: 20-12-26 ",
    "messageId": "1a292cbca85159cf",
    "ref": "294800451870"
  }
},
{
  "id": "hdfc-20261220-7543659ffe",
  "datetime": "2026-12-20T21:33:07+05:30",
  "amount": 40.0,
  "merchant": "************7724@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************7724@okbizaxis Date",
    "messageId": "1a294315628e4377",
    "ref": "287500503321"
  }
},
{
  "id": "hdfc-20261220-1177496e04",
  "datetime": "2026-12-20T21:34:17+05:30",
  "amount": 40.0,
  "merchant": "************0531@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.40.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************0531@okbizaxis Date",
    "messageId": "1a29432719eeb9d8",
    "ref": "278600505472"
  }
},
{
  "id": "hdfc-20261220-eb398870ec",
  "datetime": "2026-12-20T21:36:03+05:30",
  "amount": 60.0,
  "merchant": "************2654@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************2654@okbizaxis Date",
    "messageId": "1a2943411becee1c",
    "ref": "219900503991"
  }
},
{
  "id": "hdfc-20261220-060eafa957",
  "datetime": "2026-12-20T21:37:06+05:30",
  "amount": 20.0,
  "merchant": "******9959@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******9959@ybl Date: 20-12-26 U",
    "messageId": "1a2943504e93d20d",
    "ref": "279700505716"
  }
},
{
  "id": "hdfc-20261220-186fafebea",
  "datetime": "2026-12-20T21:39:38+05:30",
  "amount": 165.0,
  "merchant": "*******************1015@unitype",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.165.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *******************1015@unityp",
    "messageId": "1a29437533b25fa9",
    "ref": "201300504943"
  }
},
{
  "id": "hdfc-20261220-19580c5238",
  "datetime": "2026-12-20T21:42:10+05:30",
  "amount": 160.0,
  "merchant": "******2856@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.160.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******2856@ybl Date: 20-12-26 ",
    "messageId": "1a29439a30840f9c",
    "ref": "212600504771"
  }
},
{
  "id": "hdfc-20261220-f9f6cc9d6a",
  "datetime": "2026-12-20T21:44:22+05:30",
  "amount": 20.0,
  "merchant": "************0950@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************0950@okbizaxis Date",
    "messageId": "1a2943bb0734a9a4",
    "ref": "217600506674"
  }
},
{
  "id": "hdfc-20261220-56bf8704b5",
  "datetime": "2026-12-20T21:46:27+05:30",
  "amount": 200.0,
  "merchant": "****************6263@yesbankltd",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.200.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ****************6263@yesbanklt",
    "messageId": "1a2943d95ff9e70c",
    "ref": "253800505595"
  }
},
{
  "id": "hdfc-20261220-1f88f40b72",
  "datetime": "2026-12-20T22:20:29+05:30",
  "amount": 1837,
  "merchant": "*****************line@axl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.1837.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *****************line@axl Date: 20-",
    "messageId": "1a2945cb7c1fa0ec",
    "ref": "293600508123"
  }
},
{
  "id": "icici-20261221-87544ab3cf",
  "datetime": "2026-12-21T10:38:04+05:30",
  "amount": 1804,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "ICICI Bank Online Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,804.00 on Dec 21, 2026 at 10:38:04. Info: AMAZON PAY IN E COMMERCE. The Available Credit Limit on your card is INR 24,863.52 and Total Credit Limit is INR 3,40,000.00. The above limits are a ",
    "messageId": "1a29700e805ed5fc"
  }
},
{
  "id": "icici-20261221-1c101816b2",
  "datetime": "2026-12-21T10:44:48+05:30",
  "amount": 2,
  "merchant": "AMAZON",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "ICICI Bank Online Dear Customer, Your ICICI Bank Credit Card XX0008 has been used for a transaction of INR 2.00 on Dec 21, 2026 at 10:44:48. Info: AMAZON. The Available Credit Limit on your card is INR 24,861.52 and Total Credit Limit is INR 3,40,000.00. The above limits are a total of the limits of",
    "messageId": "1a297064c559719a"
  }
},
{
  "id": "hdfc-20261221-af72062031",
  "datetime": "2026-12-21T11:48:21+05:30",
  "amount": 200,
  "merchant": "HDFC Bank FASTag",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Alert: Bill payment processed successfully on BillPay Check inside for details..",
    "snippet": "HDFC BANK Alert! Your HDFC Bank FASTag bill payment has been processed successfully via BillPay Dear Customer, Your HDFC Bank FASTag bill of Rs. 200.00 for HGANP04ED60211700170 has been processed successfully via on BillPay. Details are as follows: Biller Name: HDFC Bank FASTag Mobile Number / Vehic",
    "messageId": "1a297405df8d9095",
    "ref": "HGANP04ED60211700170"
  }
},
{
  "id": "hdfc-20261221-b3099d1118",
  "datetime": "2026-12-21T11:56:09+05:30",
  "amount": 1,
  "merchant": "HDFC BANK FASTAG",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 1.00 has been debited from your HDFC Bank Credit Card ending 8946 towards HDFC BANK FASTAG on 21 Dec, 2026 at 11:56:09. To check your available balance, outstanding amount, or view recent transactions, you ma",
    "messageId": "1a297479b1ed2011"
  }
},
{
  "id": "hdfc-20261221-8712e8cf6d",
  "datetime": "2026-12-21T12:03:05+05:30",
  "amount": 100,
  "merchant": "HDFC Bank FASTag",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Recharge Successful! Of your HDFC Bank FASTag Wallet 190000141xxxxx",
    "snippet": "HDFC BANK --> Dear Customer, Your HDFC Bank NETC FASTag wallet 19000014160220 has been successfully recharged for Rs.100 on 12/21/2026 at 12:03:05 PM Hrs. Reference Number for the transaction is 1797835328807875. Enable Auto-Recharge: Click here (https://apply.fastag.hdfc.bank.in/customer/login/) Ma",
    "messageId": "1a2974ddc6f78924",
    "ref": "1797835328807875"
  }
},
{
  "id": "hdfc-20261221-af98cf44c8",
  "datetime": "2026-12-21T12:05:14+05:30",
  "amount": 500,
  "merchant": "HDFC BANK FASTAG",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 500.00 has been debited from your HDFC Bank Credit Card ending 8946 towards HDFC BANK FASTAG on 21 Dec, 2026 at 12:05:14. To check your available balance, outstanding amount, or view recent transactions, you ",
    "messageId": "1a2974fe8fc4c24a"
  }
},
{
  "id": "icici-20261221-dc89af1d27",
  "datetime": "2026-12-21T15:43:49+05:30",
  "amount": 1699.5,
  "merchant": "Google P",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "leisure",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "ICICI Bank Online Dear Customer, Your ICICI Bank Credit Card XX0008 has been used for a transaction of INR 1,699.50 on Dec 21, 2026 at 03:43:49. Info: UPI-329022433556-Google P. The Available Credit Limit on your card is INR 23,162.02 and Total Credit Limit is INR 3,40,000.00. The above limits are a",
    "messageId": "1a298182848b523a",
    "ref": "329022433556"
  }
},
{
  "id": "icici-20261222-54b94b71ff",
  "datetime": "2026-12-22T11:38:51+05:30",
  "amount": 931,
  "merchant": "AMAZON",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 931.00 on Dec 22, 2026 at 11:38:51. Info: AMAZON. The Available Credit Limit on your card is INR 22,231.02 and Total Credit Limit is INR 3,40,000.00. The above limits are a",
    "messageId": "1a29c5e1eed12a99"
  }
},
{
  "id": "hdfc-20261223-d0cfd90959",
  "datetime": "2026-12-23T12:44:05+05:30",
  "amount": 346,
  "merchant": "*********286a@sib (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.346.00 is debited from your account ending 2851 towards VPA *********286a@sib (NEW KEERTHI SUPER MARKET) on 23-12-26. UPI transaction reference no.: 284800782926. If you di",
    "messageId": "1a2a1c01cebb6958",
    "ref": "284800782926"
  }
},
{
  "id": "hdfc-20261223-c19ef788cf",
  "datetime": "2026-12-23T12:49:00+05:30",
  "amount": 372,
  "merchant": "*********286a@sib (NEW KEERTHI SUPER MARKET)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.372.00 is debited from your account ending 2851 towards VPA *********286a@sib (NEW KEERTHI SUPER MARKET) on 23-12-26. UPI transaction reference no.: 298600785067. If you di",
    "messageId": "1a2a1c4a9bf66532",
    "ref": "298600785067"
  }
},
{
  "id": "hdfc-20261223-9b1f99de9e",
  "datetime": "2026-12-23T12:56:56+05:30",
  "amount": 980,
  "merchant": "******2926@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.980.00 has been debited from your RuPay ",
    "messageId": "1a2a1cbe3e877901",
    "ref": "285800783397"
  }
}
,
{
  "id": "hdfc-20261224-c636782f50",
  "datetime": "2026-12-24T12:44:02+05:30",
  "amount": 2000.0,
  "merchant": "*********35-2@okaxis (pradeepab35-2@okaxis)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.2000.00 is debited from your account ending 2851 towards VPA *********35-2@okaxis (pradeepab35-2@okaxis) on 24-12-26. UPI transaction reference no.: 250600897577. If you did not authorize this transaction, please report it immediately at: a. When in India (To",
    "messageId": "1a2a6e66b4424ba1",
    "ref": "250600897577"
  }
},
{
  "id": "hdfc-20261224-aad9e8fd97",
  "datetime": "2026-12-24T13:18:25+05:30",
  "amount": 3.0,
  "merchant": "*********2db3@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.3.00 has been debited from your RuPay ",
    "messageId": "1a2a705eb3d020bd",
    "ref": "258100903975"
  }
},
{
  "id": "hdfc-20261224-c65070b531",
  "datetime": "2026-12-24T15:09:21+05:30",
  "amount": 150.0,
  "merchant": "***********1181@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.150.00 has been debited from your RuPay ",
    "messageId": "1a2a76b7cfbe6315",
    "ref": "262800915734"
  }
},
{
  "id": "icici-20261224-88e4cc7fcb",
  "datetime": "2026-12-24T18:26:43+05:30",
  "amount": 1304.0,
  "merchant": "SARAVANA STORES TEX",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,304.00 on Dec 24, 2026 at 06:26:43. Info: SARAVANA STORES TEX. The Available Credit Limit on your card is INR 20,929.02 and Total Credit Limit is INR 3,40,000.00. The above limits are a",
    "messageId": "1a2a82521b541ac7"
  }
},
{
  "id": "hdfc-20261224-f2dff35422",
  "datetime": "2026-12-24T19:28:51+05:30",
  "amount": 100.0,
  "merchant": "*********ohr3@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay ",
    "messageId": "1a2a859117425e55",
    "ref": "279600952107"
  }
},
{
  "id": "icici-20261224-48259362f4",
  "datetime": "2026-12-24T20:26:35+05:30",
  "amount": 1337.85,
  "merchant": "PAZHAMUDIR NILAYAM",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 1,337.85 on Dec 24, 2026 at 08:26:35. Info: PAZHAMUDIR NILAYAM. The Available Credit Limit on your card is INR 19,591.17 and Total Credit Limit is INR 3,40,000.00. The above limits are a",
    "messageId": "1a2a88e40bf0b3e1"
  }
},
{
  "id": "hdfc-20261224-93178ee576",
  "datetime": "2026-12-24T20:37:01+05:30",
  "amount": 100.0,
  "merchant": "***************4845@yesbankltd",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay ",
    "messageId": "1a2a897732305ca4",
    "ref": "257400962200"
  }
},
{
  "id": "hdfc-20261224-47b671c33a",
  "datetime": "2026-12-24T22:27:46+05:30",
  "amount": 532,
  "merchant": "**********aytm@hdfcbank",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.532.00 has been debited from your RuPay Credit Card (ending 9381) Paid to **********aytm@hdfcbank Date: ",
    "messageId": "1a2a8fcd557e3801",
    "ref": "635835187902"
  }
},
{
  "id": "hdfc-20261225-8da7af504f",
  "datetime": "2026-12-25T07:31:09+05:30",
  "amount": 541,
  "merchant": "C P MARUTHACHALAM AND",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 541.00 has been debited from your HDFC Bank Credit Card ending 8946 towards C P MARUTHACHALAM AND on 25 Dec, 2026 at 07:31:09. To check your available balance, outstanding amount, or view recent transac",
    "messageId": "1a2aaee6a67a7e85"
  }
},
{
  "id": "hdfc-20261225-042fed4258",
  "datetime": "2026-12-25T10:08:10+05:30",
  "amount": 504,
  "merchant": "***********7626@icici",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.504.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***********7626@icici Date: 25",
    "messageId": "1a2ab7e10fbe6358",
    "ref": "251800996089"
  }
},
{
  "id": "hdfc-20261225-8bf55e296c",
  "datetime": "2026-12-25T20:42:24+05:30",
  "amount": 108.96,
  "merchant": "**************.rzp@rxairtel",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "bills_utilities",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.108.96 has been debited from your RuPay Credit Card (ending 9381) Paid to **************.rzp@rxairtel Da",
    "messageId": "1a2adc2c170535cc",
    "ref": "236401073968"
  }
},
{
  "id": "hdfc-20261225-18745f27fd",
  "datetime": "2026-12-25T20:59:23+05:30",
  "amount": 109,
  "merchant": "*************8664@hdfcbank",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.109.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *************8664@hdfcbank Dat",
    "messageId": "1a2add251e37ed35",
    "ref": "223801073958"
  }
},
{
  "id": "hdfc-20261225-55246ee888",
  "datetime": "2026-12-25T21:38:12+05:30",
  "amount": 258,
  "merchant": "********cafe@rbl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.258.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ********cafe@rbl Date: 25-12-2",
    "messageId": "1a2adf5d2c3d62a0",
    "ref": "299101080049"
  }
},
{
  "id": "hdfc-20261226-3e823e6be4",
  "datetime": "2026-12-26T07:34:39+05:30",
  "amount": 1623.6,
  "merchant": "THE TUDIYALUR CO OPERA",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 1623.60 has been debited from your HDFC Bank Credit Card ending 8946 towards THE TUDIYALUR CO OPERA on 26 Dec, 2026 at 07:34:39. To check your available balance, ",
    "messageId": "1a2b01804036b92e"
  }
},
{
  "id": "hdfc-20261226-f4b59aad9e",
  "datetime": "2026-12-26T09:17:40+05:30",
  "amount": 395,
  "merchant": "******9813@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.395.00 has been debited from your RuPay Credit Card (ending 9381",
    "messageId": "1a2b07632b7a6da5",
    "ref": "296601100445"
  }
},
{
  "id": "hdfc-20261226-257fcb0955",
  "datetime": "2026-12-26T11:15:30+05:30",
  "amount": 85,
  "merchant": "*********y9yz@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.85.00 has been debited from your RuPay Credit Card (ending 9381)",
    "messageId": "1a2b0e217261e0ea",
    "ref": "289701113886"
  }
},
{
  "id": "hdfc-20261226-1dd9189ef9",
  "datetime": "2026-12-26T17:05:24+05:30",
  "amount": 110,
  "merchant": "***************2121@hdfcbank",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.110.00 has been debited from your RuPay Credit Card (ending 9381",
    "messageId": "1a2b22270cb7c72a",
    "ref": "210201157446"
  }
},
{
  "id": "hdfc-20261226-70758fadaa",
  "datetime": "2026-12-26T18:21:58+05:30",
  "amount": 105,
  "merchant": "*********74vx@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.105.00 has been debited from your RuPay Credit Card (ending 9381",
    "messageId": "1a2b26890a207660",
    "ref": "298201171163"
  }
},
{
  "id": "icici-20261226-3892367bef",
  "datetime": "2026-12-26T21:08:36+05:30",
  "amount": 800,
  "merchant": "THE GRUB HOUSE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "food_dining",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 800.00 on Dec 26, 2026 at 09:08:36. Info: THE GRUB HOUSE. The Available Credit Limit on your card is INR 18,791.17 and Total Credit Limit is INR 3,40,0",
    "messageId": "1a2b3016c829b4c4"
  }
},
{
  "id": "hdfc-20261227-aca3b608c7",
  "datetime": "2026-12-27T15:40:19+05:30",
  "amount": 150,
  "merchant": "***************.bqr@kotak (SRI KARNI TOYS)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! Rs.150.00 is debited from your account ending 2851 towards VPA ***************.bqr@kotak (SRI KARNI TOYS) on 27-12-26. UPI transaction reference no.: 636143946548. If you did not authorize this transaction, please report it i",
    "messageId": "1a2b6fade15d2afc",
    "ref": "636143946548"
  }
},
{
  "id": "hdfc-20261227-c2aedc9853",
  "datetime": "2026-12-27T17:40:45+05:30",
  "amount": 380,
  "merchant": "*********az97@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.380.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********az97@pt",
    "messageId": "1a2b76926a130e6b",
    "ref": "294001273587"
  }
},
{
  "id": "hdfc-20261227-625d8329f5",
  "datetime": "2026-12-27T17:57:27+05:30",
  "amount": 560,
  "merchant": "******2919@ybl (MALAR READYMADES AND TEXTILES)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! Rs.560.00 is debited from your account ending 2851 towards VPA ******2919@ybl (MALAR READYMADES AND TEXTILES) on 27-12-26. UPI transaction reference no.: 200401278168. If you did not authorize this transaction, please report ",
    "messageId": "1a2b77871e374daf",
    "ref": "200401278168"
  }
},
{
  "id": "hdfc-20261227-72b987b4c4",
  "datetime": "2026-12-27T18:18:20+05:30",
  "amount": 60,
  "merchant": "************6415@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************6415@",
    "messageId": "1a2b78b952369462",
    "ref": "235501282664"
  }
},
{
  "id": "hdfc-20261227-209718aff0",
  "datetime": "2026-12-27T20:33:18+05:30",
  "amount": 130,
  "merchant": "*****yupi@axb",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.130.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *****yupi@axb Da",
    "messageId": "1a2b807209ba0dab",
    "ref": "672731861904"
  }
},
{
  "id": "hdfc-20261227-f647fcb90b",
  "datetime": "2026-12-27T21:11:29+05:30",
  "amount": 150,
  "merchant": "************1937@okbizaxis (BALAMURUGAN K)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! Rs.150.00 is debited from your account ending 2851 towards VPA ************1937@okbizaxis (BALAMURUGAN K) on 27-12-26. UPI transaction reference no.: 636101986150. If you did not authorize this transaction, please report it i",
    "messageId": "1a2b82a11c423111",
    "ref": "636101986150"
  }
},
{
  "id": "hdfc-20261227-51a466840d",
  "datetime": "2026-12-27T21:13:10+05:30",
  "amount": 40,
  "merchant": "******ca14@okhdfcbank (MOHANRAJ MANI)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! Rs.40.00 is debited from your account ending 2851 towards VPA ******ca14@okhdfcbank (MOHANRAJ MANI) on 27-12-26. UPI transaction reference no.: 212301304708. If you did not authorize this transaction, please report it immedia",
    "messageId": "1a2b82ba588b3a59",
    "ref": "212301304708"
  }
},
{
  "id": "hdfc-20261227-6a77349f70",
  "datetime": "2026-12-27T21:14:33+05:30",
  "amount": 50,
  "merchant": "******0847@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******0847@ybl Da",
    "messageId": "1a2b82cde8c855b1",
    "ref": "296101306876"
  }
},
{
  "id": "hdfc-20261227-26ab5ef30b",
  "datetime": "2026-12-27T21:15:17+05:30",
  "amount": 20,
  "merchant": "*********9gx7@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********9gx7@pty",
    "messageId": "1a2b82d957599d6b",
    "ref": "277801305401"
  }
},
{
  "id": "hdfc-20261227-638aaddc7f",
  "datetime": "2026-12-27T21:16:24+05:30",
  "amount": 25,
  "merchant": "*********0akf@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.25.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********0akf@pty",
    "messageId": "1a2b82e9d906e9a0",
    "ref": "266401306184"
  }
},
{
  "id": "hdfc-20261227-515f29946e",
  "datetime": "2026-12-27T21:19:15+05:30",
  "amount": 50,
  "merchant": "*******************1015@unitype",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.50.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *****************",
    "messageId": "1a2b831364251518",
    "ref": "273501305296"
  }
},
{
  "id": "hdfc-20261227-0eb23ae6ff",
  "datetime": "2026-12-27T21:20:01+05:30",
  "amount": 100,
  "merchant": "******9752@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.100.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******9752@ybl D",
    "messageId": "1a2b831e897644dc",
    "ref": "291701304354"
  }
},
{
  "id": "hdfc-20261227-ba8f70a085",
  "datetime": "2026-12-27T21:21:55+05:30",
  "amount": 80,
  "merchant": "******5413@ybl",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ******5413@ybl Da",
    "messageId": "1a2b833a4c43ceb6",
    "ref": "200301305330"
  }
},
{
  "id": "hdfc-20261227-3a6311dda0",
  "datetime": "2026-12-27T21:23:06+05:30",
  "amount": 20,
  "merchant": "************0950@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We’re sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.20.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************0950@",
    "messageId": "1a2b834b752e32f4",
    "ref": "279201306831"
  }
},
{
  "id": "icici-20261228-167671ef7c",
  "datetime": "2026-12-28T11:17:28+05:30",
  "amount": 5115,
  "merchant": "AMAZON PAY IN GROCERY",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "groceries",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 5115.00 on Dec 28, 2026 at 11:17:28. Info: AMAZON PAY IN GROCERY. The Available Credit Limit on your card is INR 13,676.17 and Total Credit Limit is INR 3,40,000.00.",
    "messageId": "1a2bb311fa0792f3"
  }
},
{
  "id": "hdfc-20261228-9cf6c83fc3",
  "datetime": "2026-12-28T22:49:02+05:30",
  "amount": 5900,
  "merchant": "*********oans@ybl (RAZORPAY)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "emi",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! Rs.5900.00 is debited from your account ending 2851 towards VPA *********oans@ybl (RAZORPAY) on 28-12-26. UPI transaction reference no.: 636273659526.",
    "messageId": "1a2bda9c14865175",
    "ref": "636273659526"
  }
},
{
  "id": "icici-20261229-a2f7b26367",
  "datetime": "2026-12-29T12:40:32+05:30",
  "amount": 3777.33,
  "merchant": "AMAZON PAY IN E COMMERCE",
  "bank": "ICICI",
  "paymentMethod": "credit_card",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "Transaction alert for your ICICI Bank Credit Card",
    "snippet": "Dear Customer, Your ICICI Bank Credit Card XX8004 has been used for a transaction of INR 3,777.33 on Dec 29, 2026 at 12:40:32. Info: AMAZON PAY IN E COMMERCE.",
    "messageId": "1a2c0a3739fe2181"
  }
},
{
  "id": "hdfc-20261230-73baf7f60b",
  "datetime": "2026-12-30T18:27:44+05:30",
  "amount": 97511,
  "merchant": "******************.rzp@axisbank (D A R JEWELLERY)",
  "bank": "HDFC",
  "paymentMethod": "upi",
  "category": "shopping",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! Rs.97511.00 is debited from your account ending 2851 towards VPA ******************.rzp@axisbank (D A R JEWELLERY) on 30-12-26. UPI transaction reference no.: 299101618441. If you did not authorize this transaction, please re",
    "messageId": "1a2c7073baf7f60b",
    "ref": "299101618441"
  }
},
{
  "id": "hdfc-20261230-8e23e7bcd2",
  "datetime": "2026-12-30T19:39:28+05:30",
  "amount": 150,
  "merchant": "************0449@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.150.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************0449",
    "messageId": "1a2c748e23e7bcd2",
    "ref": "214101633478"
  }
},
{
  "id": "hdfc-20261230-93935d7659",
  "datetime": "2026-12-30T20:32:15+05:30",
  "amount": 300,
  "merchant": "*********k96u@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.300.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********k96u@pt",
    "messageId": "1a2c7793935d7659",
    "ref": "253801638330"
  }
},
{
  "id": "hdfc-20261230-6ccc8dc10f",
  "datetime": "2026-12-30T21:39:30+05:30",
  "amount": 2453.85,
  "merchant": "************1-01@jiopay",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "HDFC BANK --> Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.2453.85 has been debited from your RuPay Credit Card (ending 9381) Paid to ************1-0",
    "messageId": "1a2c7b6ccc8dc10f",
    "ref": "236001646101"
  }
},
{
  "id": "hdfc-20261231-b5cb849f9b",
  "datetime": "2026-12-31T12:18:06+05:30",
  "amount": 500,
  "merchant": "S RAMESH AND BROS",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 500.00 has been debited from your HDFC Bank Credit Card ending 8946 towards S RAMESH AND BROS on 31 Dec, 2026 at 12:18:06.",
    "messageId": "1a2cadb5cb849f9b"
  }
},
{
  "id": "hdfc-20261231-242f4c92e7",
  "datetime": "2026-12-31T14:10:40+05:30",
  "amount": 60,
  "merchant": "***************3891@hdfcbank",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.60.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***************3891@hdfcbank Date: 31-12-26",
    "messageId": "1a2cb4242f4c92e7",
    "ref": "205901701985"
  }
},
{
  "id": "hdfc-20261231-c4359c784c",
  "datetime": "2026-12-31T15:49:00+05:30",
  "amount": 504,
  "merchant": "**************4123@cnrb",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.504.00 has been debited from your RuPay Credit Card (ending 9381) Paid to **************4123@cnrb Date: 31-12-26",
    "messageId": "1a2cb9c4359c784c",
    "ref": "234401715931"
  }
},
{
  "id": "hdfc-20261231-7b9fc39d62",
  "datetime": "2026-12-31T16:18:59+05:30",
  "amount": 330,
  "merchant": "************3250@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.330.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************3250@okbizaxis Date: 31-12-26",
    "messageId": "1a2cbb7b9fc39d62",
    "ref": "263201720608"
  }
},
{
  "id": "hdfc-20261231-c8681c5cd8",
  "datetime": "2026-12-31T16:24:12+05:30",
  "amount": 200,
  "merchant": "************8609@okbizaxis",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.200.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ************8609@okbizaxis Date: 31-12-26",
    "messageId": "1a2cbbc8681c5cd8",
    "ref": "254301721340"
  }
},
{
  "id": "hdfc-20261231-1c6b5bd3cb",
  "datetime": "2026-12-31T16:29:59+05:30",
  "amount": 130,
  "merchant": "***********0064@cnrb",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.130.00 has been debited from your RuPay Credit Card (ending 9381) Paid to ***********0064@cnrb Date: 31-12-26",
    "messageId": "1a2cbc1c6b5bd3cb",
    "ref": "203701721522"
  }
},
{
  "id": "hdfc-20270101-09ef6d5931ac",
  "datetime": "2027-01-01T15:09:49+05:30",
  "amount": 542.7,
  "merchant": "KM PETRO FUELS",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "petrol_fuel",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "A payment was made using your Credit Card",
    "snippet": "Dear Customer, Greetings from HDFC Bank. We would like to inform you that Rs. 542.70 has been debited from your HDFC Bank Credit Card ending 8946 towards KM PETRO FUELS on 01 Jan, 2027 at 15:09:49.",
    "messageId": "1a2d09ef6d5931ac"
  }
},
{
  "id": "hdfc-20270101-62a478ca33",
  "datetime": "2027-01-01T15:35:22+05:30",
  "amount": 80,
  "merchant": "*********knqe@pty",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.80.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********knqe@pty Date: 01-01-27",
    "messageId": "1a2d0b62a478ca33",
    "ref": "397001851576"
  }
},
{
  "id": "hdfc-20270101-9895ee1ca9",
  "datetime": "2027-01-01T22:03:32+05:30",
  "amount": 160,
  "merchant": "*********n9ex@ptys",
  "bank": "HDFC",
  "paymentMethod": "credit_card",
  "category": "other",
  "status": "posted",
  "source": {
    "provider": "gmail",
    "subject": "❗  You have done a UPI txn. Check details!",
    "snippet": "Dear Customer, Greetings from HDFC Bank! We're sharing this alert to help you quickly check a recent UPI transaction made using your RuPay Credit Card. Transaction Details: Rs.160.00 has been debited from your RuPay Credit Card (ending 9381) Paid to *********n9ex@ptys Date: 01-01-27",
    "messageId": "1a2d219895ee1ca9",
    "ref": "387001916986"
  }
}
]
