'use client'

import { OrderSummary } from '@/components/composites/order-summary'
import { TrustBadges } from '@/components/native/trust-signals'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/hooks/useCart'
import { cn } from '@/lib/utils'
import {
   Check,
   CreditCard,
   MapPin,
   Package,
   Plus,
   Smartphone,
   Truck,
   Wallet,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

type Address = {
   id: string
   address: string
   city: string
   phone: string
   postalCode: string
}

export default function Checkout() {
   const router = useRouter()
   const [currentStep, setCurrentStep] = useState(1)
   const { cart, refreshCart } = useCart()

   // Address state
   const [savedAddresses, setSavedAddresses] = useState<Address[]>([])
   const [selectedAddressId, setSelectedAddressId] = useState<string>('')
   const [isNewAddress, setIsNewAddress] = useState(false)
   const [loadingAddresses, setLoadingAddresses] = useState(true)

   // New address form
   const [addressForm, setAddressForm] = useState({
      address: '',
      city: '',
      phone: '',
      postalCode: '',
   })

   // Payment method state
   const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>(
      'online'
   )
   const [paymentMode, setPaymentMode] = useState<
      'UPI' | 'DC' | 'CC' | 'NB' | 'MW'
   >('UPI')

   // Order state
   const [placing, setPlacing] = useState(false)
   const [error, setError] = useState('')
   const [syncingCart, setSyncingCart] = useState(false)

   // Sync local cart items to database (ensures DB cart matches what user sees)
   async function syncLocalCartToDatabase() {
      const localCart = localStorage.getItem('Cart')
      if (!localCart) return

      try {
         const parsed = JSON.parse(localCart)
         const items = parsed?.items || []

         for (const item of items) {
            if (item.productId && item.count > 0) {
               await fetch('/api/cart', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                     productId: item.productId,
                     count: item.count,
                  }),
               })
            }
         }
      } catch (err) {
         console.error('Failed to sync local cart:', err)
      }
   }

   // Redirect if cart is empty
   useEffect(() => {
      // Wait for cart to load before checking
      if (cart !== null && (!cart?.items || cart.items.length === 0)) {
         router.push('/cart')
      }
   }, [cart, router])

   // Fetch saved addresses
   useEffect(() => {
      async function fetchAddresses() {
         try {
            const res = await fetch('/api/addresses')
            if (res.ok) {
               const data = await res.json()
               setSavedAddresses(data)
               if (data.length > 0) {
                  setSelectedAddressId(data[0].id)
               } else {
                  setIsNewAddress(true)
               }
            }
         } catch (err) {
            console.error('Failed to fetch addresses', err)
         } finally {
            setLoadingAddresses(false)
         }
      }
      fetchAddresses()
   }, [])

   async function placeOrder() {
      setPlacing(true)
      setError('')

      try {
         // Sync local cart to database before placing order
         setSyncingCart(true)
         await syncLocalCartToDatabase()
         setSyncingCart(false)

         // Refresh cart from database to ensure we have latest state
         await refreshCart()

         // Verify cart has items after sync
         const cartRes = await fetch('/api/cart')
         if (!cartRes.ok) {
            setError('Failed to verify cart. Please try again.')
            setPlacing(false)
            return
         }
         const dbCart = await cartRes.json()
         if (!dbCart?.items?.length) {
            setError('Your cart is empty. Please add items before checkout.')
            setPlacing(false)
            return
         }

         let addressId = selectedAddressId

         // Create new address if needed
         if (isNewAddress) {
            const { address, city, phone, postalCode } = addressForm
            if (!address || !city || !phone || !postalCode) {
               setError('Please fill all address fields')
               setPlacing(false)
               return
            }

            const addrRes = await fetch('/api/addresses', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ address, city, phone, postalCode }),
            })

            if (!addrRes.ok) {
               setError('Failed to save address')
               setPlacing(false)
               return
            }

            const newAddr = await addrRes.json()
            addressId = newAddr.id
         }

         if (!addressId) {
            setError('Please select or add an address')
            setPlacing(false)
            return
         }

         // Create order
         const orderRes = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ addressId }),
         })

         if (!orderRes.ok) {
            const errText = await orderRes.text()
            setError(errText || 'Failed to place order')
            setPlacing(false)
            return
         }

         const order = await orderRes.json()

         // Handle based on payment method
         if (paymentMethod === 'cod') {
            // Clear cart from localStorage and refresh
            if (typeof window !== 'undefined' && window.localStorage) {
               window.localStorage.removeItem('Cart')
            }
            await refreshCart()
            router.push('/profile/orders')
         } else {
            // Initiate online payment
            const paymentRes = await fetch('/api/payments/initiate', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({
                  orderId: order.id,
                  paymentMode,
               }),
            })

            if (!paymentRes.ok) {
               const errText = await paymentRes.text()
               setError(errText || 'Failed to initiate payment')
               setPlacing(false)
               return
            }

            const paymentData = await paymentRes.json()

            // Clear cart from localStorage
            if (typeof window !== 'undefined' && window.localStorage) {
               window.localStorage.removeItem('Cart')
            }

            // Redirect to payment gateway
            window.location.href = paymentData.paymentUrl
         }
      } catch (err) {
         console.error('Place order error:', err)
         setError('Something went wrong')
         setPlacing(false)
      }
   }

   const steps = [
      { number: 1, title: 'Shipping', icon: MapPin },
      { number: 2, title: 'Review', icon: Package },
   ]

   // PG charges in percentage (with 18% GST included in calculation)
   const pgChargeRates: Record<string, number> = {
      UPI: 0,
      DC: 2.5,
      CC: 2.5,
      NB: 1.5,
      MW: 1.5,
   }

   function calculateCosts() {
      let totalAmount = 0,
         discountAmount = 0

      if (cart?.items) {
         for (const item of cart.items) {
            totalAmount += item.count * item.product.price
            discountAmount += item.count * item.product.discount
         }
      }

      const subtotal = totalAmount
      const discount = discountAmount
      const afterDiscountAmount = totalAmount - discountAmount
      const tax = afterDiscountAmount * 0.09
      const shipping = afterDiscountAmount >= 500 ? 0 : 50
      const baseTotal = afterDiscountAmount + tax + shipping

      // Calculate PG charges only for online payment
      let pgCharges = 0
      if (paymentMethod === 'online') {
         const chargePercent = pgChargeRates[paymentMode] || 0
         const baseCharge = (baseTotal * chargePercent) / 100
         const gst = baseCharge * 0.18
         pgCharges = parseFloat((baseCharge + gst).toFixed(2))
      }

      const total = baseTotal + pgCharges

      return { subtotal, discount, tax, shipping, pgCharges, total }
   }

   const costs = calculateCosts()

   return (
      <div className="space-y-8">
         {/* Header */}
         <div>
            <h1 className="font-serif text-3xl font-bold md:text-4xl">
               Checkout
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
               Complete your purchase securely
            </p>
         </div>

         {/* Progress Indicator */}
         <div className="flex items-center justify-center">
            {steps.map((step, index) => (
               <div key={step.number} className="flex items-center">
                  <div className="flex flex-col items-center">
                     <div
                        className={cn(
                           'flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors',
                           currentStep > step.number
                              ? 'border-primary bg-primary text-white'
                              : currentStep === step.number
                                ? 'border-primary bg-white text-primary'
                                : 'border-gray-300 bg-white text-gray-400'
                        )}
                     >
                        {currentStep > step.number ? (
                           <Check className="h-6 w-6" />
                        ) : (
                           <step.icon className="h-6 w-6" />
                        )}
                     </div>
                     <span
                        className={cn(
                           'mt-2 text-sm font-medium',
                           currentStep >= step.number
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                        )}
                     >
                        {step.title}
                     </span>
                  </div>
                  {index < steps.length - 1 && (
                     <div
                        className={cn(
                           'mx-4 h-0.5 w-16 md:w-24',
                           currentStep > step.number
                              ? 'bg-primary'
                              : 'bg-gray-300'
                        )}
                     />
                  )}
               </div>
            ))}
         </div>

         {/* Main Content */}
         <div className="grid gap-8 lg:grid-cols-3">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
               {/* Shipping Information */}
               {currentStep >= 1 && (
                  <Card>
                     <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <MapPin className="h-5 w-5" />
                           Shipping Address
                           {currentStep > 1 && (
                              <Badge variant="secondary" className="ml-auto">
                                 Completed
                              </Badge>
                           )}
                        </CardTitle>
                     </CardHeader>
                     <CardContent className="space-y-4">
                        {loadingAddresses ? (
                           <p className="text-muted-foreground">
                              Loading addresses...
                           </p>
                        ) : (
                           <>
                              {/* Address selector */}
                              <RadioGroup
                                 value={
                                    isNewAddress ? 'new' : selectedAddressId
                                 }
                                 onValueChange={(val) => {
                                    if (val === 'new') {
                                       setIsNewAddress(true)
                                       setSelectedAddressId('')
                                    } else {
                                       setIsNewAddress(false)
                                       setSelectedAddressId(val)
                                    }
                                 }}
                              >
                                 {savedAddresses.map((addr) => (
                                    <div
                                       key={addr.id}
                                       className={cn(
                                          'flex items-start space-x-3 rounded-lg border p-4',
                                          selectedAddressId === addr.id &&
                                             !isNewAddress &&
                                             'border-primary bg-primary/5'
                                       )}
                                    >
                                       <RadioGroupItem
                                          value={addr.id}
                                          id={addr.id}
                                       />
                                       <Label
                                          htmlFor={addr.id}
                                          className="flex-1 cursor-pointer"
                                       >
                                          <p className="font-medium">
                                             {addr.address}
                                          </p>
                                          <p className="text-sm text-muted-foreground">
                                             {addr.city}, {addr.postalCode}
                                          </p>
                                          <p className="text-sm text-muted-foreground">
                                             {addr.phone}
                                          </p>
                                       </Label>
                                    </div>
                                 ))}

                                 {/* Add new address option */}
                                 <div
                                    className={cn(
                                       'flex items-start space-x-3 rounded-lg border p-4',
                                       isNewAddress &&
                                          'border-luxury-red bg-luxury-red/5'
                                    )}
                                 >
                                    <RadioGroupItem
                                       value="new"
                                       id="new-address"
                                    />
                                    <Label
                                       htmlFor="new-address"
                                       className="flex cursor-pointer items-center gap-2"
                                    >
                                       <Plus className="h-4 w-4" />
                                       Add new address
                                    </Label>
                                 </div>
                              </RadioGroup>

                              {/* New address form */}
                              {isNewAddress && (
                                 <div className="mt-4 space-y-4 rounded-lg border p-4">
                                    <div className="space-y-2">
                                       <Label htmlFor="address">
                                          Street Address
                                       </Label>
                                       <Input
                                          id="address"
                                          placeholder="123 Main St, Apt 4"
                                          value={addressForm.address}
                                          onChange={(e) =>
                                             setAddressForm((f) => ({
                                                ...f,
                                                address: e.target.value,
                                             }))
                                          }
                                       />
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                       <div className="space-y-2">
                                          <Label htmlFor="city">City</Label>
                                          <Input
                                             id="city"
                                             placeholder="Mumbai"
                                             value={addressForm.city}
                                             onChange={(e) =>
                                                setAddressForm((f) => ({
                                                   ...f,
                                                   city: e.target.value,
                                                }))
                                             }
                                          />
                                       </div>
                                       <div className="space-y-2">
                                          <Label htmlFor="postalCode">
                                             Postal Code
                                          </Label>
                                          <Input
                                             id="postalCode"
                                             placeholder="400001"
                                             value={addressForm.postalCode}
                                             onChange={(e) =>
                                                setAddressForm((f) => ({
                                                   ...f,
                                                   postalCode: e.target.value,
                                                }))
                                             }
                                          />
                                       </div>
                                    </div>
                                    <div className="space-y-2">
                                       <Label htmlFor="phone">
                                          Phone Number
                                       </Label>
                                       <Input
                                          id="phone"
                                          type="tel"
                                          placeholder="+91 98765 43210"
                                          value={addressForm.phone}
                                          onChange={(e) =>
                                             setAddressForm((f) => ({
                                                ...f,
                                                phone: e.target.value,
                                             }))
                                          }
                                       />
                                    </div>
                                 </div>
                              )}
                           </>
                        )}

                        {currentStep === 1 && (
                           <Button
                              onClick={() => setCurrentStep(2)}
                              disabled={
                                 !isNewAddress && !selectedAddressId
                                    ? true
                                    : isNewAddress &&
                                      (!addressForm.address ||
                                         !addressForm.city ||
                                         !addressForm.phone ||
                                         !addressForm.postalCode)
                              }
                              className="w-full bg-primary hover:bg-primary/90"
                           >
                              Continue to Review
                           </Button>
                        )}
                     </CardContent>
                  </Card>
               )}

               {/* Order Review */}
               {currentStep === 2 && (
                  <Card>
                     <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <Package className="h-5 w-5" />
                           Review Your Order
                        </CardTitle>
                     </CardHeader>
                     <CardContent className="space-y-4">
                        {/* Selected address */}
                        <div className="rounded-lg bg-muted/50 p-4">
                           <p className="mb-2 text-sm font-medium text-muted-foreground">
                              Shipping to:
                           </p>
                           {isNewAddress ? (
                              <div>
                                 <p>{addressForm.address}</p>
                                 <p className="text-sm text-muted-foreground">
                                    {addressForm.city}, {addressForm.postalCode}
                                 </p>
                                 <p className="text-sm text-muted-foreground">
                                    {addressForm.phone}
                                 </p>
                              </div>
                           ) : (
                              savedAddresses
                                 .filter((a) => a.id === selectedAddressId)
                                 .map((addr) => (
                                    <div key={addr.id}>
                                       <p>{addr.address}</p>
                                       <p className="text-sm text-muted-foreground">
                                          {addr.city}, {addr.postalCode}
                                       </p>
                                       <p className="text-sm text-muted-foreground">
                                          {addr.phone}
                                       </p>
                                    </div>
                                 ))
                           )}
                        </div>

                        {/* Payment method */}
                        <div className="space-y-3">
                           <p className="text-sm font-medium">Payment Method</p>
                           <RadioGroup
                              value={paymentMethod}
                              onValueChange={(val) =>
                                 setPaymentMethod(val as 'online' | 'cod')
                              }
                              className="space-y-2"
                           >
                              <div
                                 className={cn(
                                    'flex items-center gap-3 rounded-lg border p-4 cursor-pointer',
                                    paymentMethod === 'online' &&
                                       'border-luxury-red bg-luxury-red/5'
                                 )}
                              >
                                 <RadioGroupItem value="online" id="online" />
                                 <Label
                                    htmlFor="online"
                                    className="flex-1 cursor-pointer"
                                 >
                                    <div className="flex items-center gap-2">
                                       <CreditCard className="h-5 w-5 text-muted-foreground" />
                                       <div>
                                          <p className="font-medium">
                                             Pay Online
                                          </p>
                                          <p className="text-sm text-muted-foreground">
                                             UPI, Cards, Net Banking, Wallets
                                          </p>
                                       </div>
                                    </div>
                                 </Label>
                              </div>

                              <div
                                 className={cn(
                                    'flex items-center gap-3 rounded-lg border p-4 cursor-pointer',
                                    paymentMethod === 'cod' &&
                                       'border-luxury-red bg-luxury-red/5'
                                 )}
                              >
                                 <RadioGroupItem value="cod" id="cod" />
                                 <Label
                                    htmlFor="cod"
                                    className="flex-1 cursor-pointer"
                                 >
                                    <div className="flex items-center gap-2">
                                       <Truck className="h-5 w-5 text-muted-foreground" />
                                       <div>
                                          <p className="font-medium">
                                             Cash on Delivery
                                          </p>
                                          <p className="text-sm text-muted-foreground">
                                             Pay when your order arrives
                                          </p>
                                       </div>
                                    </div>
                                 </Label>
                              </div>
                           </RadioGroup>

                           {/* Payment mode selection for online payment */}
                           {paymentMethod === 'online' && (
                              <div className="mt-4 rounded-lg border p-4 space-y-3">
                                 <p className="text-sm font-medium">
                                    Select Payment Mode
                                 </p>
                                 <RadioGroup
                                    value={paymentMode}
                                    onValueChange={(val) =>
                                       setPaymentMode(
                                          val as
                                             | 'UPI'
                                             | 'DC'
                                             | 'CC'
                                             | 'NB'
                                             | 'MW'
                                       )
                                    }
                                    className="grid grid-cols-2 gap-2"
                                 >
                                    <div
                                       className={cn(
                                          'flex items-center gap-2 rounded-lg border p-3 cursor-pointer',
                                          paymentMode === 'UPI' &&
                                             'border-primary bg-primary/5'
                                       )}
                                    >
                                       <RadioGroupItem value="UPI" id="upi" />
                                       <Label
                                          htmlFor="upi"
                                          className="cursor-pointer flex items-center gap-2"
                                       >
                                          <Smartphone className="h-4 w-4" />
                                          <span>UPI</span>
                                          <span className="text-xs text-green-600">
                                             Free
                                          </span>
                                       </Label>
                                    </div>

                                    <div
                                       className={cn(
                                          'flex items-center gap-2 rounded-lg border p-3 cursor-pointer',
                                          paymentMode === 'DC' &&
                                             'border-primary bg-primary/5'
                                       )}
                                    >
                                       <RadioGroupItem value="DC" id="dc" />
                                       <Label
                                          htmlFor="dc"
                                          className="cursor-pointer flex items-center gap-2"
                                       >
                                          <CreditCard className="h-4 w-4" />
                                          <span>Debit Card</span>
                                       </Label>
                                    </div>

                                    <div
                                       className={cn(
                                          'flex items-center gap-2 rounded-lg border p-3 cursor-pointer',
                                          paymentMode === 'CC' &&
                                             'border-primary bg-primary/5'
                                       )}
                                    >
                                       <RadioGroupItem value="CC" id="cc" />
                                       <Label
                                          htmlFor="cc"
                                          className="cursor-pointer flex items-center gap-2"
                                       >
                                          <CreditCard className="h-4 w-4" />
                                          <span>Credit Card</span>
                                       </Label>
                                    </div>

                                    <div
                                       className={cn(
                                          'flex items-center gap-2 rounded-lg border p-3 cursor-pointer',
                                          paymentMode === 'NB' &&
                                             'border-primary bg-primary/5'
                                       )}
                                    >
                                       <RadioGroupItem value="NB" id="nb" />
                                       <Label
                                          htmlFor="nb"
                                          className="cursor-pointer flex items-center gap-2"
                                       >
                                          <Wallet className="h-4 w-4" />
                                          <span>Net Banking</span>
                                       </Label>
                                    </div>
                                 </RadioGroup>

                                 {costs.pgCharges > 0 && (
                                    <p className="text-xs text-muted-foreground">
                                       PG charges (incl. GST): ₹
                                       {costs.pgCharges.toFixed(2)}
                                    </p>
                                 )}
                              </div>
                           )}
                        </div>

                        <Separator />

                        {/* Order items */}
                        <div className="space-y-3">
                           {cart?.items?.map((item, index) => (
                              <div
                                 key={index}
                                 className="flex items-center gap-4 py-2"
                              >
                                 <div className="flex-1">
                                    <p className="font-medium">
                                       {item.product.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                       Quantity: {item.count}
                                    </p>
                                 </div>
                                 <p className="font-medium">
                                    ₹{item.product.price * item.count}
                                 </p>
                              </div>
                           ))}
                        </div>

                        {error && (
                           <p className="text-sm text-red-500">{error}</p>
                        )}

                        <div className="flex gap-2">
                           <Button
                              onClick={() => setCurrentStep(1)}
                              variant="outline"
                              className="flex-1"
                              disabled={placing}
                           >
                              Back
                           </Button>
                           <Button
                              onClick={placeOrder}
                              disabled={placing || syncingCart}
                              className="flex-1 bg-primary hover:bg-primary/90"
                           >
                              {syncingCart
                                 ? 'Syncing Cart...'
                                 : placing
                                   ? 'Placing Order...'
                                   : 'Place Order'}
                           </Button>
                        </div>
                     </CardContent>
                  </Card>
               )}

               {/* Trust Badges */}
               <TrustBadges />
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
               <div className="sticky top-24">
                  <OrderSummary
                     subtotal={costs.subtotal}
                     shipping={costs.shipping}
                     tax={costs.tax}
                     discount={costs.discount}
                     pgCharges={costs.pgCharges}
                     total={costs.total}
                     showPromoCode={false}
                  />
               </div>
            </div>
         </div>
      </div>
   )
}
