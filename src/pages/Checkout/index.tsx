import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronRight, CreditCard, Smartphone, Package } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { formatPrice } from '../../utils';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { CheckoutFormData } from '../../types';

const STEPS = ['Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const [orderId] = useState(`ORD-${Math.floor(Math.random() * 90000) + 10000}`);
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutFormData>({
    email: user?.email || '',
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    phone: '',
    address: user?.addresses[0]?.street || '',
    city: user?.addresses[0]?.city || '',
    state: user?.addresses[0]?.state || '',
    zip: user?.addresses[0]?.zip || '',
    country: user?.addresses[0]?.country || 'India',
    paymentMethod: 'card',
  });

  const update = (k: keyof CheckoutFormData, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handlePlaceOrder = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1800));
    setPlacing(false);
    clearCart();
    setOrdered(true);
  };

  if (items.length === 0 && !ordered) {
    navigate('/cart');
    return null;
  }

  if (ordered) {
    return (
      <div className="pt-[72px] min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h1 className="font-display font-bold text-3xl text-neutral-900 mb-2">Order Placed!</h1>
          <p className="text-sm font-sans text-neutral-500 mb-2">
            Thank you for shopping with VŌGA. Your order is confirmed.
          </p>
          <p className="font-mono text-sm text-brand-500 bg-brand-50 px-4 py-2 rounded-full inline-block mb-6">
            {orderId}
          </p>
          <p className="text-xs font-sans text-neutral-400 mb-8">
            You'll receive a confirmation email at <strong>{form.email}</strong>. Expected delivery: 3–5 business days.
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => navigate('/profile/orders')} variant="outline">View Orders</Button>
            <Button onClick={() => navigate('/products')}>Continue Shopping</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[72px] min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="font-display font-bold text-3xl text-neutral-900 mb-8">Checkout</h1>

        {/* Stepper */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-2 text-sm font-sans font-medium transition-colors ${
                  i <= step ? 'text-neutral-900 cursor-pointer' : 'text-neutral-400 cursor-default'
                }`}
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono border-2 transition-colors ${
                  i < step ? 'bg-green-500 border-green-500 text-white' :
                  i === step ? 'bg-neutral-950 border-neutral-950 text-white' :
                  'bg-white border-neutral-200 text-neutral-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </span>
                <span className="hidden sm:inline">{s}</span>
              </button>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 ${i < step ? 'bg-green-400' : 'bg-neutral-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-neutral-100 p-6">
              {/* Step 0: Shipping */}
              {step === 0 && (
                <div>
                  <h2 className="font-display font-semibold text-lg mb-5">Shipping Details</h2>
                  <div className="space-y-4">
                    <Input label="Email" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="First Name" value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="Priya" />
                      <Input label="Last Name" value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="Sharma" />
                    </div>
                    <Input label="Phone" type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" />
                    <Input label="Street Address" value={form.address} onChange={e => update('address', e.target.value)} placeholder="24 MG Road, Koramangala" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="City" value={form.city} onChange={e => update('city', e.target.value)} placeholder="Bangalore" />
                      <Input label="State" value={form.state} onChange={e => update('state', e.target.value)} placeholder="Karnataka" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Zip / Postal Code" value={form.zip} onChange={e => update('zip', e.target.value)} placeholder="560034" />
                      <Input label="Country" value={form.country} onChange={e => update('country', e.target.value)} placeholder="India" />
                    </div>
                  </div>
                  <Button fullWidth size="lg" className="mt-6" onClick={() => setStep(1)}>
                    Continue to Payment <ChevronRight size={16} />
                  </Button>
                </div>
              )}

              {/* Step 1: Payment */}
              {step === 1 && (
                <div>
                  <h2 className="font-display font-semibold text-lg mb-5">Payment Method</h2>
                  <div className="space-y-3 mb-6">
                    {[
                      { value: 'card', icon: CreditCard, label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                      { value: 'upi', icon: Smartphone, label: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                      { value: 'cod', icon: Package, label: 'Cash on Delivery', desc: 'Pay when you receive' },
                    ].map(({ value, icon: Icon, label, desc }) => (
                      <label
                        key={value}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          form.paymentMethod === value ? 'border-neutral-950 bg-neutral-50' : 'border-neutral-100 hover:border-neutral-300'
                        }`}
                      >
                        <input type="radio" name="payment" value={value} checked={form.paymentMethod === value}
                          onChange={() => update('paymentMethod', value)} className="accent-neutral-950" />
                        <Icon size={20} className="text-neutral-600 shrink-0" />
                        <div>
                          <p className="text-sm font-sans font-medium text-neutral-900">{label}</p>
                          <p className="text-xs font-sans text-neutral-400">{desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {form.paymentMethod === 'card' && (
                    <div className="space-y-4 p-4 bg-neutral-50 rounded-xl mb-6">
                      <Input label="Card Number" placeholder="1234 5678 9012 3456" value={form.cardNumber || ''} onChange={e => update('cardNumber', e.target.value)} />
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="Expiry" placeholder="MM / YY" value={form.cardExpiry || ''} onChange={e => update('cardExpiry', e.target.value)} />
                        <Input label="CVV" placeholder="•••" value={form.cardCvv || ''} onChange={e => update('cardCvv', e.target.value)} />
                      </div>
                    </div>
                  )}
                  {form.paymentMethod === 'upi' && (
                    <div className="p-4 bg-neutral-50 rounded-xl mb-6">
                      <Input label="UPI ID" placeholder="yourname@upi" value={form.upiId || ''} onChange={e => update('upiId', e.target.value)} />
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
                    <Button fullWidth size="lg" onClick={() => setStep(2)}>
                      Review Order <ChevronRight size={16} />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Review */}
              {step === 2 && (
                <div>
                  <h2 className="font-display font-semibold text-lg mb-5">Review Order</h2>

                  {/* Shipping Summary */}
                  <div className="mb-5 p-4 bg-neutral-50 rounded-xl">
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-mono text-neutral-400 tracking-wider">SHIP TO</p>
                      <button onClick={() => setStep(0)} className="text-xs text-brand-500 hover:text-brand-600 font-sans">Edit</button>
                    </div>
                    <p className="text-sm font-sans text-neutral-900 mt-1">{form.firstName} {form.lastName}</p>
                    <p className="text-sm font-sans text-neutral-600">{form.address}, {form.city}, {form.state} {form.zip}</p>
                    <p className="text-sm font-sans text-neutral-600">{form.country} · {form.phone}</p>
                  </div>

                  {/* Items */}
                  <div className="space-y-3 mb-5">
                    {items.map(item => (
                      <div key={`${item.productId}-${item.selectedVariant.id}`} className="flex items-center gap-3">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-14 object-cover rounded-xl" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-sans font-medium text-neutral-900 truncate">{item.product.name}</p>
                          <p className="text-xs font-mono text-neutral-400">
                            {item.selectedVariant.color} {item.selectedVariant.size && `/ ${item.selectedVariant.size}`} × {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-sans font-semibold shrink-0">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                    <Button fullWidth size="lg" variant="secondary" onClick={handlePlaceOrder} loading={placing}>
                      Place Order · {formatPrice(total)}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl border border-neutral-100 p-5 sticky top-24">
              <h3 className="font-display font-semibold text-base mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm font-sans text-neutral-600 mb-4">
                {items.map(item => (
                  <div key={`${item.productId}-${item.selectedVariant.id}`} className="flex justify-between">
                    <span className="truncate mr-2 text-xs">{item.product.name} ×{item.quantity}</span>
                    <span className="shrink-0">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-neutral-100 pt-3 space-y-2 text-sm font-sans text-neutral-600">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {shipping === 0 ? <span className="text-green-600">Free</span> : <span>{formatPrice(shipping)}</span>}
                </div>
                <div className="flex justify-between"><span>GST</span><span>{formatPrice(tax)}</span></div>
              </div>
              <div className="border-t border-neutral-100 mt-3 pt-3 flex justify-between font-semibold text-neutral-900">
                <span>Total</span>
                <span className="font-display font-bold text-lg">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
