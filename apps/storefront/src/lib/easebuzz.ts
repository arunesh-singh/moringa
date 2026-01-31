import crypto from 'crypto'

const EASEBUZZ_BASE_URL =
   process.env.EASEBUZZ_BASE_URL || 'https://testpay.easebuzz.in'
const EASEBUZZ_MERCHANT_KEY = process.env.EASEBUZZ_MERCHANT_KEY || ''
const EASEBUZZ_SALT = process.env.EASEBUZZ_SALT || ''

export type PaymentMode = 'DC' | 'CC' | 'NB' | 'UPI' | 'BT' | 'MW'

// PG charges in percentage
export const PG_CHARGES: Record<PaymentMode, number> = {
   DC: 2.5,
   CC: 2.5,
   NB: 1.5,
   UPI: 0,
   BT: 1,
   MW: 1.5,
}

export interface InitiatePaymentParams {
   txnid: string
   amount: number
   productinfo: string
   firstname: string
   email: string
   phone: string
   surl: string // success URL (callback)
   furl: string // failure URL (callback)
   udf1?: string // orderId
   udf2?: string // paymentId
   udf3?: string // userId
   udf4?: string
   udf5?: string
   udf6?: string
   udf7?: string
   udf8?: string
   udf9?: string
   udf10?: string
}

export interface EasebuzzCallbackData {
   txnid: string
   amount: string
   productinfo: string
   firstname: string
   email: string
   phone: string
   status: 'success' | 'failure' | 'userCancelled' | 'pending'
   hash: string
   error_Message?: string
   bank_ref_num?: string
   bankcode?: string
   cardnum?: string
   name_on_card?: string
   cardCategory?: string
   addedon?: string
   payment_source?: string
   PG_TYPE?: string
   bank_name?: string
   surl?: string
   furl?: string
   udf1?: string
   udf2?: string
   udf3?: string
   udf4?: string
   udf5?: string
   udf6?: string
   udf7?: string
   udf8?: string
   udf9?: string
   udf10?: string
   unmappedstatus?: string
   net_amount_debit?: string
   deduction_percentage?: string
   merchant_logo?: string
   easepayid?: string
   mode?: string
}

/**
 * Generate SHA-512 hash for payment initiation
 * Format: key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5|udf6|udf7|udf8|udf9|udf10|salt
 */
export function generateInitiationHash(params: InitiatePaymentParams): string {
   const hashString = [
      EASEBUZZ_MERCHANT_KEY,
      params.txnid,
      parseFloat(params.amount.toString()),
      params.productinfo,
      params.firstname,
      params.email,
      params.udf1 || '',
      params.udf2 || '',
      params.udf3 || '',
      params.udf4 || '',
      params.udf5 || '',
      params.udf6 || '',
      params.udf7 || '',
      params.udf8 || '',
      params.udf9 || '',
      params.udf10 || '',
      EASEBUZZ_SALT,
   ].join('|')

   return crypto.createHash('sha512').update(hashString).digest('hex')
}

/**
 * Verify callback hash from Easebuzz
 * Format: salt|status|udf10|udf9|udf8|udf7|udf6|udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key
 */
export function verifyCallbackHash(data: EasebuzzCallbackData): boolean {
   const hashString = [
      EASEBUZZ_SALT,
      data.status,
      data.udf10 || '',
      data.udf9 || '',
      data.udf8 || '',
      data.udf7 || '',
      data.udf6 || '',
      data.udf5 || '',
      data.udf4 || '',
      data.udf3 || '',
      data.udf2 || '',
      data.udf1 || '',
      data.email,
      data.firstname,
      data.productinfo,
      data.amount,
      data.txnid,
      EASEBUZZ_MERCHANT_KEY,
   ].join('|')

   const calculatedHash = crypto
      .createHash('sha512')
      .update(hashString)
      .digest('hex')

   return calculatedHash === data.hash
}

/**
 * Generate unique transaction ID (max 25 chars for Easebuzz)
 */
export function generateTxnId(orderId: string): string {
   const sanitized = orderId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8)
   return `ORD${sanitized}${Date.now()}`
}

/**
 * Calculate PG charges including 18% GST
 */
export function calculatePgCharges(amount: number, mode: PaymentMode): number {
   const chargePercent = PG_CHARGES[mode]
   const baseCharge = (amount * chargePercent) / 100
   const gst = baseCharge * 0.18
   return parseFloat((baseCharge + gst).toFixed(2))
}

/**
 * Initiate payment with Easebuzz
 * Returns the payment URL for redirect
 */
export async function initiatePayment(
   params: InitiatePaymentParams
): Promise<{ success: boolean; paymentUrl?: string; error?: string }> {
   const hash = generateInitiationHash(params)

   const formData = new URLSearchParams({
      key: EASEBUZZ_MERCHANT_KEY,
      txnid: params.txnid,
      amount: parseFloat(params.amount.toString()).toString(),
      productinfo: params.productinfo,
      firstname: params.firstname,
      email: params.email,
      phone: params.phone,
      surl: params.surl,
      furl: params.furl,
      hash: hash,
      udf1: params.udf1 || '',
      udf2: params.udf2 || '',
      udf3: params.udf3 || '',
      udf4: params.udf4 || '',
      udf5: params.udf5 || '',
      udf6: params.udf6 || '',
      udf7: params.udf7 || '',
      udf8: params.udf8 || '',
      udf9: params.udf9 || '',
      udf10: params.udf10 || '',
   })

   try {
      const response = await fetch(
         `${EASEBUZZ_BASE_URL}/payment/initiateLink`,
         {
            method: 'POST',
            headers: {
               'Content-Type': 'application/x-www-form-urlencoded',
               Accept: 'application/json',
            },
            body: formData.toString(),
         }
      )

      const result = await response.json()
      console.log('[EASEBUZZ_RESPONSE]', JSON.stringify(result))

      if (result.status === 1 && result.data) {
         // Return URL for redirection
         return {
            success: true,
            paymentUrl: `${EASEBUZZ_BASE_URL}/pay/${result.data}`,
         }
      }

      return {
         success: false,
         error: result.data || result.error_desc || 'Payment initiation failed',
      }
   } catch (error) {
      console.error('[EASEBUZZ_INITIATE_ERROR]', error)
      return {
         success: false,
         error: 'Failed to connect to payment gateway',
      }
   }
}
