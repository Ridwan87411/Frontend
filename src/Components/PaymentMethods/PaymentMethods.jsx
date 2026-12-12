import amex from '../../assets/pay-american-express.png'
import mastercard from '../../assets/pay-mastercard.png'
import bkash from '../../assets/pay-bkash.png'
import nagad from '../../assets/pay-nagad.png'
import visa from '../../assets/pay-visa.png'
import unionpay from '../../assets/pay-unionpay.png'
import upay from '../../assets/pay-upay.png'
import './PaymentMethods.css'

const methods = [
  { name: 'American Express', image: amex, position: [23.5, 29] },
  { name: 'Mastercard', image: mastercard, position: [77.5, 29] },
  { name: 'NexusPay', position: [50, 47] },
  { name: 'bKash', image: bkash, position: [34, 70] },
  { name: 'Nagad', image: nagad, position: [66, 70] },
  { name: 'Visa', image: visa, position: [12, 84] },
  { name: 'UnionPay', image: unionpay, position: [50, 99] },
  { name: 'Upay', image: upay, position: [90, 84] },
]

const orbitDots = [[28, 36], [56, 45], [14, 53], [50, 70], [76, 63], [26, 92], [59.5, 96]]

export default function PaymentMethods() {
  return (
    <section className="payment-methods payment-reference" id="payment-methods" aria-labelledby="payment-title">
      <div className="payment-methods-content">
        <div className="payment-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="payment-kicker">Payment Methods</span>
        <h2 id="payment-title"><strong>10+ Payment Methods Available</strong><br />For International User and Local Users</h2>
        <p>Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic<br />Wallet, CellFin, MTB, CityTouch, bMoney, MCash, DBL Nexus, and MeghnaPay — all accepted.<br />Every transaction is verified through Pay Station and EPS gateways.</p>
        <a className="stats-button payment-cta" href="#sign-up">Create An Account <span>↗</span></a>

        <div className="payment-display" role="group" aria-label="Available payment methods">
          <div className="payment-disc payment-disc-outer" aria-hidden="true" />
          <div className="payment-disc payment-disc-middle" aria-hidden="true" />
          <div className="payment-disc payment-disc-inner" aria-hidden="true" />
          {orbitDots.map(([left, top]) => (
            <i className="payment-marker" key={left} style={{ left: `${left}%`, top: `${top}%` }} aria-hidden="true" />
          ))}
          {methods.map(({ name, image, position: [left, top] }) => (
            <div className="payment-logo" key={name} style={{ left: `${left}%`, top: `${top}%` }}>
              {image ? <img src={image} alt={name} /> : <span>{name}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
