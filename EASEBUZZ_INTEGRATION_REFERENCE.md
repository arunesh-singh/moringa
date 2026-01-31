# Easebuzz Payment Gateway Integration Reference

## Overview
Easebuzz integration using SHA-512 hash security. Supports: DC, CC, NB, UPI, BT, MW payment modes.

## Environment Variables
```env
EASEBUZZ_MERCHANT_KEY=your_key
EASEBUZZ_SALT=your_salt
EASEBUZZ_BASE_URL=https://testpay.easebuzz.in  # or https://pay.easebuzz.in for prod
```

## Hash Generation (Payment Initiation)

Sequence: `key|txnid|amount|productinfo|firstname|email|udf1-10|salt`

```typescript
import crypto from "crypto";

function generateHash(params: {
  txnid: string;
  amount: number;
  productinfo: string;
  firstname: string;
  email: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  udf4?: string;
  udf5?: string;
  udf6?: string;
  udf7?: string;
}): string {
  const hashString = [
    MERCHANT_KEY,
    params.txnid,
    parseFloat(params.amount.toString()),
    params.productinfo,
    params.firstname,
    params.email,
    params.udf1 || "",
    params.udf2 || "",
    params.udf3 || "",
    params.udf4 || "",
    params.udf5 || "",
    params.udf6 || "",
    params.udf7 || "",
    "", "", "",  // udf8, udf9, udf10 (empty)
    SALT,
  ].join("|");

  return crypto.createHash("sha512").update(hashString).digest("hex");
}
```

## Hash Verification (Callback) - REVERSE SEQUENCE

Sequence: `salt|status|udf10-1|email|firstname|productinfo|amount|txnid|key`

```typescript
function verifyHash(callback: EasebuzzCallback): boolean {
  const hashString = [
    SALT,
    callback.status,
    callback.udf10 || "",
    callback.udf9 || "",
    callback.udf8 || "",
    callback.udf7 || "",
    callback.udf6 || "",
    callback.udf5 || "",
    callback.udf4 || "",
    callback.udf3 || "",
    callback.udf2 || "",
    callback.udf1 || "",
    callback.email,
    callback.firstname,
    callback.productinfo,
    callback.amount,
    callback.txnid,
    MERCHANT_KEY,
  ].join("|");

  const generated = crypto.createHash("sha512").update(hashString).digest("hex");
  return generated === callback.hash;
}
```

## Payment Initiation

```typescript
async function initiatePayment(params: InitiatePaymentParams) {
  const hash = generateHash(params);

  const formData = new URLSearchParams({
    key: MERCHANT_KEY,
    txnid: params.txnid,
    amount: params.amount.toString(),
    productinfo: params.productinfo,
    firstname: params.firstname,
    phone: params.phone,
    email: params.email,
    surl: params.successUrl,  // Redirect on success
    furl: params.failureUrl,  // Redirect on failure
    hash: hash,
  });

  // Add optional fields if present
  if (params.udf1) formData.append("udf1", params.udf1);
  // ... udf2-7, address fields, etc.

  const response = await fetch(`${BASE_URL}/payment/initiateLink`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: formData.toString(),
  });

  const data = await response.json();
  // data.data contains access key
  // Payment URL: `${BASE_URL}/pay/${data.data}`
  return data;
}
```

## Callback Data Structure

```typescript
interface EasebuzzCallback {
  txnid: string;
  mihpayid: string;        // Easebuzz payment ID
  mode: string;            // Payment mode used
  status: string;          // success, failure, userCancelled
  unmappedstatus: string;
  key: string;
  amount: string;
  firstname: string;
  email: string;
  phone: string;
  productinfo: string;
  hash: string;            // Verify this!
  bank_ref_num: string;
  bankcode: string;
  error: string;
  error_Message: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  udf4?: string;
  udf5?: string;
  udf6?: string;
  udf7?: string;
  udf8?: string;
  udf9?: string;
  udf10?: string;
}
```

## Webhook Handler

**CRITICAL**: Always return HTTP 200 to Easebuzz, regardless of errors.

```typescript
async function handleWebhook(webhookData: EasebuzzCallback) {
  // 1. Verify hash FIRST
  if (!verifyHash(webhookData)) {
    console.error("Invalid hash");
    return { success: true };  // Still return 200!
  }

  // 2. Find payment in DB
  const payment = await db.payment.findUnique({
    where: { transactionId: webhookData.txnid }
  });

  // 3. Validate amount (prevent tampering)
  if (Math.abs(parseFloat(webhookData.amount) - payment.amount) > 0.01) {
    console.error("Amount mismatch - possible tampering");
    return { success: true };  // Still return 200!
  }

  // 4. Idempotency - only update if PENDING/PROCESSING
  if (!["PENDING", "PROCESSING"].includes(payment.status)) {
    return { success: true };  // Already processed
  }

  // 5. Map status
  const statusMap = {
    success: "SUCCESS",
    failure: "FAILED",
    userCancelled: "CANCELLED",
  };
  const newStatus = statusMap[webhookData.status] || "PROCESSING";

  // 6. Update DB
  await db.payment.update({
    where: { id: payment.id },
    data: {
      status: newStatus,
      easebuzzStatus: webhookData.status,
      paymentMode: webhookData.mode,
      bankRefNumber: webhookData.bank_ref_num,
      paymentResponse: webhookData,
      completedAt: new Date(),
    }
  });

  return { success: true };
}
```

## Transaction Verification (Manual)

```typescript
async function verifyTransaction(txnid: string, amount: number) {
  const hashString = `${MERCHANT_KEY}|${txnid}|${amount}|${SALT}`;
  const hash = crypto.createHash("sha512").update(hashString).digest("hex");

  const formData = new URLSearchParams({
    key: MERCHANT_KEY,
    txnid: txnid,
    amount: amount.toString(),
    hash: hash,
  });

  const response = await fetch(`${BASE_URL}/transaction/v2/retrieve`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: formData.toString(),
  });

  return response.json();
}
```

## PG Charges Calculation

```typescript
const pgCharges: Record<string, number> = {
  DC: 2.5,   // Debit Card
  CC: 2.5,   // Credit Card
  NB: 1.5,   // Net Banking
  UPI: 0,    // UPI (free)
  BT: 1,     // Bank Transfer
  MW: 1.5,   // Mobile Wallet
};

function calculateTotalAmount(type: string, orderAmount: number): number {
  const pgCharge = pgCharges[type];
  const totalPgCharge = pgCharge + (pgCharge * 0.18);  // +18% GST
  return (orderAmount * 100) / (100 - totalPgCharge);
}
```

## Database Schema (Prisma)

```prisma
model Payment {
  id            String  @id @default(cuid())
  transactionId String  @unique
  deptId        String
  referenceId   String?
  amount        Float
  currency      String  @default("INR")

  customerName  String
  customerEmail String
  customerPhone String

  paymentMode    String?
  status         PaymentStatus @default(PENDING)
  easebuzzStatus String?

  callbackUrl String
  successUrl  String?
  failureUrl  String?

  productInfo String?
  udf1        String?
  udf2        String?
  udf3        String?
  udf4        String?
  udf5        String?

  easebuzzOrderId String?
  bankRefNumber   String?
  paymentResponse Json?
  errorMessage    String?

  initiatedAt DateTime  @default(now())
  completedAt DateTime?
  updatedAt   DateTime  @updatedAt

  @@index([deptId])
  @@index([status])
  @@index([transactionId])
}

enum PaymentStatus {
  PENDING
  SUCCESS
  FAILED
  CANCELLED
  TIMEOUT
  REFUNDED
  PROCESSING
}
```

## Security Checklist

- [ ] Hash verification on ALL callbacks
- [ ] Amount validation (DB vs callback)
- [ ] Idempotent status updates (only PENDING→SUCCESS)
- [ ] IDOR protection (validate ownership before returning data)
- [ ] Return HTTP 200 to Easebuzz (prevents infinite retries)
- [ ] No PII in logs

## Flow Summary

1. Generate unique `txnid`
2. Calculate amount with PG charges (if applicable)
3. Store payment as PENDING
4. Call `/payment/initiateLink` with hash
5. Redirect user to `${BASE_URL}/pay/${accessKey}`
6. User completes payment
7. Easebuzz calls webhook/redirects to surl/furl
8. Verify hash → validate amount → update status
9. Trigger business logic (add wallet balance, etc.)
