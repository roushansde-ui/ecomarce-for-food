import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {
  const { getTotalCartAmount, setCartItems } = useContext(StoreContext)
  const navigate = useNavigate()

  const subtotal = getTotalCartAmount ? getTotalCartAmount() : 0
  const deliveryFee = subtotal === 0 ? 0 : 2
  const total = subtotal + deliveryFee

  const [step, setStep] = useState('delivery') // 'delivery' | 'payment' | 'success'
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [orderId, setOrderId] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleProceedToPayment = (e) => {
    e.preventDefault()
    if (total === 0) {
      alert('Your cart is empty! Please add items before proceeding to payment.')
      return
    }
    setStep('payment')
  }

  const handleConfirmPayment = (e) => {
    e.preventDefault()
    const generatedId = 'TOM-' + Math.floor(100000 + Math.random() * 900000)
    setOrderId(generatedId)
    if (setCartItems) {
      setCartItems({})
    }
    setStep('success')
  }

  if (step === 'success') {
    return (
      <div className='place-order' style={{ justifyContent: 'center', textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ maxWidth: '500px', width: '100%', padding: '32px', border: '1px solid #e2e2e2', borderRadius: '12px', background: '#fff' }}>
          <h2 style={{ color: '#16a34a', marginBottom: '12px' }}>Payment Successful!</h2>
          <p style={{ color: '#555', marginBottom: '16px' }}>
            Thank you{formData.firstName ? `, ${formData.firstName}` : ''}! Your order has been placed in demo mode.
          </p>
          <p style={{ fontWeight: '600', marginBottom: '8px' }}>Order ID: {orderId}</p>
          <p style={{ marginBottom: '24px' }}>Amount Paid: <b>${total}</b> ({paymentMethod.toUpperCase()})</p>
          <button
            type='button'
            onClick={() => navigate('/')}
            style={{ background: 'tomato', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  if (step === 'payment') {
    return (
      <form className='place-order' onSubmit={handleConfirmPayment}>
        <div className='place-order-left'>
          <p className='title'>Payment Method (Demo)</p>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <button
              type='button'
              onClick={() => setPaymentMethod('card')}
              style={{
                padding: '10px 16px',
                borderRadius: '6px',
                border: paymentMethod === 'card' ? '2px solid tomato' : '1px solid #ccc',
                background: paymentMethod === 'card' ? '#fff5f3' : '#fff',
                cursor: 'pointer'
              }}
            >
              Credit / Debit Card
            </button>
            <button
              type='button'
              onClick={() => setPaymentMethod('upi')}
              style={{
                padding: '10px 16px',
                borderRadius: '6px',
                border: paymentMethod === 'upi' ? '2px solid tomato' : '1px solid #ccc',
                background: paymentMethod === 'upi' ? '#fff5f3' : '#fff',
                cursor: 'pointer'
              }}
            >
              UPI
            </button>
            <button
              type='button'
              onClick={() => setPaymentMethod('cod')}
              style={{
                padding: '10px 16px',
                borderRadius: '6px',
                border: paymentMethod === 'cod' ? '2px solid tomato' : '1px solid #ccc',
                background: paymentMethod === 'cod' ? '#fff5f3' : '#fff',
                cursor: 'pointer'
              }}
            >
              Cash on Delivery
            </button>
          </div>

          {paymentMethod === 'card' && (
            <>
              <input type='text' placeholder='Card Number (e.g. 4242 4242 4242 4242)' required />
              <div className='multi-fields'>
                <input type='text' placeholder='MM / YY' required />
                <input type='password' placeholder='CVV' maxLength={4} required />
              </div>
              <input type='text' placeholder='Cardholder Name' required />
            </>
          )}

          {paymentMethod === 'upi' && (
            <input type='text' placeholder='Enter UPI ID (e.g. name@upi)' required />
          )}

          {paymentMethod === 'cod' && (
            <p style={{ color: '#555', marginBottom: '15px' }}>
              Pay with cash upon delivery at {formData.street || 'your address'}.
            </p>
          )}
        </div>

        <div className='place-order-right'>
          <div className='cart-total'>
            <h2>Order Summary</h2>
            <div>
              <div className='cart-total-details'>
                <p>Subtotal</p>
                <p>${subtotal}</p>
              </div>
              <div className='cart-total-details'>
                <p>Delivery Fee</p>
                <p>${deliveryFee}</p>
              </div>
              <hr />
              <div className='cart-total-details'>
                <b>Total</b>
                <b>${total}</b>
              </div>
            </div>
            <button type='submit'>PAY NOW (${total})</button>
            <button
              type='button'
              onClick={() => setStep('delivery')}
              style={{ marginTop: '10px', background: '#64748b' }}
            >
              BACK TO DELIVERY
            </button>
          </div>
        </div>
      </form>
    )
  }

  return (
    <form className='place-order' onSubmit={handleProceedToPayment}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input name='firstName' value={formData.firstName} onChange={handleChange} type="text" placeholder='First Name' required />
          <input name='lastName' value={formData.lastName} onChange={handleChange} type="text" placeholder='Last Name' required />
        </div>
        <input name='email' value={formData.email} onChange={handleChange} type="email" placeholder='Email address' required />
        <input name='street' value={formData.street} onChange={handleChange} type="text" placeholder='Street' required />
        <div className="multi-fields">
          <input name='city' value={formData.city} onChange={handleChange} type="text" placeholder='City' required />
          <input name='state' value={formData.state} onChange={handleChange} type="text" placeholder='State' required />
        </div>
        <div className="multi-fields">
          <input name='zipCode' value={formData.zipCode} onChange={handleChange} type="text" placeholder='Zip Code' required />
          <input name='country' value={formData.country} onChange={handleChange} type="text" placeholder='Country' required />
        </div>
        <input name='phone' value={formData.phone} onChange={handleChange} type="text" placeholder='Phone' required />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${subtotal}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${deliveryFee}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${total}</b>
            </div>
          </div>
          <button type="submit">PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
