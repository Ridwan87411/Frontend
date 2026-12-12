import verifiedByPay from '../../assets/verified-by-pay.png'
import payWithEps from '../../assets/pay-with-eps.png'
import visa from '../../assets/pay-visa.png'
import mastercard from '../../assets/pay-mastercard.png'
import americanExpress from '../../assets/pay-american-express.png'
import unionpay from '../../assets/pay-unionpay.png'
import bkash from '../../assets/pay-bkash.png'
import nagad from '../../assets/pay-nagad.png'
import rocket from '../../assets/pay-rocket.png'
import upay from '../../assets/pay-upay.png'
import okWallet from '../../assets/pay-ok-wallet.png'
import tap from '../../assets/pay-tap.png'
import jalalabadWallet from '../../assets/pay-jalalabad-wallet.png'
import cellfin from '../../assets/pay-cellfin.png'
import mtb from '../../assets/pay-mtb.png'
import citytouch from '../../assets/pay-citytouch.png'
import dmoney from '../../assets/pay-dmoney.png'
import mcash from '../../assets/pay-mcash.png'

const paymentIcons = [
  ['VISA', visa],
  ['Mastercard', mastercard],
  ['American Express', americanExpress],
  ['UnionPay', unionpay],
  ['bKash', bkash],
  ['Nagad', nagad],
  ['Rocket', rocket],
  ['Upay', upay],
  ['OK Wallet', okWallet],
  ['Tap', tap],
  ['Jalalabad Wallet', jalalabadWallet],
  ['CellFin', cellfin],
  ['MTB', mtb],
  ['Citytouch', citytouch],
  ['bMoney', dmoney],
  ['MCash', mcash],
]

function PayGroup({ title, eps = false }) {
  return <div className="pay-group">
    <h2 className={eps ? 'pay-eps-title' : 'pay-title-image'}>
      {eps ? <img src={payWithEps} alt="Pay With EPS" /> : <img src={verifiedByPay} alt="Verified by Pay" />}
    </h2>
    <div className="pay-grid">
      {paymentIcons.map(([name, icon], index) => <div className={`pay-tile pay-tile-${index}`} key={`${title}-${name}`}>
        <img src={icon} alt={name} />
      </div>)}
    </div>
  </div>
}

export default function Pay() {
  return <section className="pay" id="pay-methods"><div className="pay-content"><PayGroup title="pay" /><PayGroup title="eps" eps /></div></section>
}
