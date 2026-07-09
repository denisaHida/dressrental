import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CustomerHeader } from "../components/Layout";
import { Booking, currency, formatLong, iso, today } from "../data";
import { useStore } from "../store";

export default function Checkout() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { dresses, draft, addBooking } = useStore();
  const dress = dresses.find((d) => d.id === id);

  const [processing, setProcessing] = useState(false);
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [exp, setExp] = useState("12 / 28");
  const [cvc, setCvc] = useState("123");

  if (!dress || !draft.startDate || !draft.endDate || !draft.customerName) {
    return (
      <div className="page-customer">
        <CustomerHeader />
        <div className="catalog-hero">
          <h1>Almost there</h1>
          <p>Your booking details are incomplete.</p>
          <Link to="/catalog" className="btn">
            Start again
          </Link>
        </div>
      </div>
    );
  }

  const total = dress.rentalPrice + dress.deposit;

  const pay = () => {
    setProcessing(true);
    setTimeout(() => {
      const booking: Booking = {
        id: `b${Math.floor(1000 + Math.random() * 9000)}`,
        dressId: dress.id,
        customerName: draft.customerName!,
        email: draft.email!,
        phone: draft.phone!,
        size: draft.size!,
        startDate: draft.startDate!,
        endDate: draft.endDate!,
        rentalPrice: dress.rentalPrice,
        deposit: dress.deposit,
        total,
        status: "pending",
        paymentStatus: "paid",
        depositStatus: "held",
        createdAt: iso(today()),
      };
      addBooking(booking);
      navigate(`/confirmation/${booking.id}`);
    }, 1600);
  };

  return (
    <div className="page-customer">
      <CustomerHeader />

      <div className="checkout-steps">
        <span className="step done">Dress & dates</span>
        <span className="step done">Your details</span>
        <span className="step current">Payment</span>
      </div>

      <div className="booking-layout">
        <div className="card checkout-card">
          <h2>Payment</h2>
          <p className="form-sub">
            This is a demo — no real card is charged. Use the pre-filled test
            card and press pay.
          </p>

          <label className="field">
            <span>Card number</span>
            <input value={card} onChange={(e) => setCard(e.target.value)} />
          </label>
          <div className="field-split">
            <label className="field">
              <span>Expiry</span>
              <input value={exp} onChange={(e) => setExp(e.target.value)} />
            </label>
            <label className="field">
              <span>CVC</span>
              <input value={cvc} onChange={(e) => setCvc(e.target.value)} />
            </label>
          </div>

          <button
            className={`btn btn-lg btn-block ${processing ? "loading" : ""}`}
            onClick={pay}
            disabled={processing}
          >
            {processing ? (
              <span className="btn-spinner-wrap">
                <span className="spinner" /> Processing payment…
              </span>
            ) : (
              `Pay ${currency(total)} today`
            )}
          </button>
          <div className="secure-note">🔒 Secured & encrypted · Demo mode</div>
        </div>

        <aside className="card price-breakdown">
          <h3>Order summary</h3>
          <div className="pb-dress">
            <strong>{dress.name}</strong>
            <span>
              {draft.size} · {formatLong(draft.startDate)} →{" "}
              {formatLong(draft.endDate)}
            </span>
          </div>
          <div className="pb-rows">
            <div className="pb-row">
              <span>Rental price</span>
              <strong>{currency(dress.rentalPrice)}</strong>
            </div>
            <div className="pb-row">
              <span>Refundable deposit</span>
              <strong>{currency(dress.deposit)}</strong>
            </div>
            <div className="pb-row muted">
              <span>Cleaning & care</span>
              <strong>Included</strong>
            </div>
            <div className="pb-divider" />
            <div className="pb-row grand">
              <span>Total due today</span>
              <strong>{currency(total)}</strong>
            </div>
            <p className="pb-note">
              {currency(dress.deposit)} of this is a refundable hold, released
              after your return.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
