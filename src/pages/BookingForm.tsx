import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DressArt from "../components/DressArt";
import { CustomerHeader } from "../components/Layout";
import { currency, formatLong } from "../data";
import { useStore } from "../store";

export default function BookingForm() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { dresses, draft, setDraft } = useStore();
  const dress = dresses.find((d) => d.id === id);

  const [name, setName] = useState(draft.customerName ?? "");
  const [email, setEmail] = useState(draft.email ?? "");
  const [phone, setPhone] = useState(draft.phone ?? "");
  const [touched, setTouched] = useState(false);

  if (!dress || !draft.startDate || !draft.endDate) {
    return (
      <div className="page-customer">
        <CustomerHeader />
        <div className="catalog-hero">
          <h1>Let's start your booking</h1>
          <p>Please choose a dress and your dates first.</p>
          <Link to="/catalog" className="btn">
            Browse the collection
          </Link>
        </div>
      </div>
    );
  }

  const emailValid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const phoneValid = phone.replace(/\D/g, "").length >= 7;
  const valid = name.trim().length > 1 && emailValid && phoneValid;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setDraft({ customerName: name, email, phone });
    navigate(`/checkout/${dress.id}`);
  };

  return (
    <div className="page-customer">
      <CustomerHeader />

      <div className="checkout-steps">
        <span className="step done">Dress & dates</span>
        <span className="step current">Your details</span>
        <span className="step">Payment</span>
      </div>

      <div className="booking-layout">
        <form className="booking-form card" onSubmit={submit} noValidate>
          <h2>Your details</h2>
          <p className="form-sub">
            We'll use these to confirm your booking and send reminders.
          </p>

          <label className="field">
            <span>Full name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Amara Bennett"
              autoComplete="name"
            />
          </label>

          <label className="field">
            <span>Email address</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
            />
            {touched && !emailValid && (
              <em className="field-error">Please enter a valid email.</em>
            )}
          </label>

          <label className="field">
            <span>Phone number</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(415) 555-0142"
              type="tel"
              autoComplete="tel"
            />
            {touched && !phoneValid && (
              <em className="field-error">Please enter a valid phone number.</em>
            )}
          </label>

          <button className="btn btn-lg btn-block" type="submit">
            Continue to payment
          </button>
          <Link to={`/dress/${dress.id}`} className="back-link">
            ← Change dress or dates
          </Link>
        </form>

        <aside className="booking-aside card">
          <div className="aside-img">
            <DressArt palette={dress.palette} silhouette={dress.silhouette} />
          </div>
          <h3>{dress.name}</h3>
          <span className="designer">{dress.designer}</span>
          <div className="aside-rows">
            <div>
              <span>Size</span>
              <strong>{draft.size}</strong>
            </div>
            <div>
              <span>Pickup</span>
              <strong>{formatLong(draft.startDate)}</strong>
            </div>
            <div>
              <span>Return</span>
              <strong>{formatLong(draft.endDate)}</strong>
            </div>
            <div>
              <span>Rental</span>
              <strong>{currency(dress.rentalPrice)}</strong>
            </div>
            <div>
              <span>Deposit</span>
              <strong>{currency(dress.deposit)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
