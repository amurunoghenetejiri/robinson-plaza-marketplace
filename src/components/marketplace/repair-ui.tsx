import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Store,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BOOKING_DEPOSIT,
  MONTHLY_RENT,
  type BookingStatus,
  type DeviceType,
  type ProblemType,
  type Repairer,
  estimateServicePrice,
  formatNaira,
  getBooking,
  getRepairer,
  getRepairerReviews,
  getRepairerSession,
  loadBookings,
  nextBookingId,
  repairers,
  saveBooking,
  setRepairerSession,
  splitDeposit,
  updateBookingStatus,
} from "@/lib/repair-data";

const DEVICES: DeviceType[] = ["iPhone", "Samsung", "Tecno", "Infinix", "Laptop", "Tablet", "Other"];
const PROBLEMS: ProblemType[] = ["Screen Break", "Battery", "Charging Port", "Water Damage", "Board", "Software", "Other"];
const STATUS_FLOW: BookingStatus[] = ["Booked", "Phone Received", "Diagnosing", "Repairing", "Ready for Pickup", "Completed"];

function RepairerCard({ repairer, highlightPrice }: { repairer: Repairer; highlightPrice?: number }) {
  return (
    <article className="repairer-card">
      <div className="repairer-card-top">
        <span className="repairer-avatar">{repairer.photoInitials}</span>
        <div>
          <strong>
            {repairer.name} {repairer.verified && <BadgeCheck aria-label="Verified" />}
          </strong>
          <span className="repairer-rating">
            <Star aria-hidden="true" /> {repairer.rating.toFixed(1)} · {repairer.repairsDone} repairs
          </span>
          <span className="repairer-loc">
            <MapPin aria-hidden="true" /> {repairer.shopNumber}
          </span>
        </div>
      </div>
      {highlightPrice !== undefined && (
        <p className="repairer-from-price">From {formatNaira(highlightPrice)} for this job</p>
      )}
      <div className="repairer-card-actions">
        <Link className="btn-secondary-link" params={{ slug: repairer.slug }} to="/repairs/$slug">
          View profile
        </Link>
        <Link className="btn-primary-link" to="/repairs/book" search={{ repairer: repairer.slug }}>
          Book repair
        </Link>
      </div>
    </article>
  );
}

export function RepairsHomePage() {
  const [query, setQuery] = useState("");
  const [device, setDevice] = useState<string>("");
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<"rating" | "price" | "repairs">("rating");

  const filtered = useMemo(() => {
    let list = [...repairers];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.services.some((s) => s.name.toLowerCase().includes(q)) ||
          r.devices.some((d) => d.toLowerCase().includes(q)),
      );
    }
    if (device) list = list.filter((r) => r.devices.includes(device as DeviceType));
    if (minRating) list = list.filter((r) => r.rating >= minRating);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "repairs") list.sort((a, b) => b.repairsDone - a.repairsDone);
    if (sort === "price") {
      list.sort((a, b) => {
        const pa = Math.min(...a.services.map((s) => s.fromPrice));
        const pb = Math.min(...b.services.map((s) => s.fromPrice));
        return pa - pb;
      });
    }
    return list;
  }, [query, device, minRating, sort]);

  return (
    <div className="repair-page">
      <div className="repair-hero">
        <p className="eyebrow">Robinson Plaza repairs</p>
        <h1>Phone & laptop repairs inside the plaza</h1>
        <p>Book trusted repairers, pay a small deposit online, and settle the balance in the shop.</p>
        <div className="repair-hero-actions">
          <Link className="btn-primary-link" to="/repairs/book">
            Book a repair <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="btn-secondary-link" to="/repairs/onboard">
            Become a repairer
          </Link>
        </div>
      </div>

      <form
        className="repair-search-bar"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Search aria-hidden="true" />
        <Input
          aria-label="Search repairs"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search repair — e.g. iPhone screen, battery..."
          value={query}
        />
      </form>

      <div className="repair-filters">
        <label>
          Device
          <select aria-label="Filter by device" onChange={(e) => setDevice(e.target.value)} value={device}>
            <option value="">All devices</option>
            {DEVICES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label>
          Rating
          <select aria-label="Minimum rating" onChange={(e) => setMinRating(Number(e.target.value))} value={minRating}>
            <option value={0}>Any</option>
            <option value={4}>4+</option>
            <option value={4.5}>4.5+</option>
            <option value={4.8}>4.8+</option>
          </select>
        </label>
        <label>
          Sort
          <select aria-label="Sort repairers" onChange={(e) => setSort(e.target.value as typeof sort)} value={sort}>
            <option value="rating">Highest rated</option>
            <option value="price">Lowest price</option>
            <option value="repairs">Most repairs</option>
          </select>
        </label>
      </div>

      <div className="repairer-grid">
        {filtered.map((r) => (
          <RepairerCard key={r.id} repairer={r} />
        ))}
      </div>
      {filtered.length === 0 && <p className="empty-repairs">No repairers match these filters.</p>}
    </div>
  );
}

export function RepairerProfilePage({ slug }: { slug: string }) {
  const repairer = getRepairer(slug);
  if (!repairer) {
    return (
      <div className="repair-page">
        <h1>Repairer not found</h1>
        <Link to="/repairs">Back to repairs</Link>
      </div>
    );
  }
  const reviews = getRepairerReviews(repairer.id);
  const wa = `https://wa.me/${repairer.whatsapp}`;

  return (
    <div className="repair-page">
      <div className="repairer-profile-header">
        <span className="repairer-avatar large">{repairer.photoInitials}</span>
        <div>
          <h1>
            {repairer.name} {repairer.verified && <BadgeCheck aria-label="Verified" />}
          </h1>
          <p className="repairer-rating">
            <Star aria-hidden="true" /> {repairer.rating.toFixed(1)} ({repairer.repairsDone} repairs)
          </p>
          <p>
            <MapPin aria-hidden="true" /> {repairer.shopNumber}, {repairer.location}
          </p>
          <p>
            <Phone aria-hidden="true" /> {repairer.phone}
          </p>
          <div className="profile-actions">
            <a className="btn-primary-link" href={wa} rel="noreferrer" target="_blank">
              <MessageCircle aria-hidden="true" /> Chat on WhatsApp
            </a>
            <Link className="btn-secondary-link" search={{ repairer: repairer.slug }} to="/repairs/book">
              Book Repair Now
            </Link>
            <a className="btn-ghost-link" href={wa} rel="noreferrer" target="_blank">
              Negotiate Price
            </a>
          </div>
        </div>
      </div>

      <div className="repair-stats">
        <div>
          <strong>{repairer.repairsDone}</strong>
          <span>Total repairs</span>
        </div>
        <div>
          <strong>{repairer.successRate}%</strong>
          <span>Success rate</span>
        </div>
        <div>
          <strong>{repairer.avgMinutes} mins</strong>
          <span>Avg time</span>
        </div>
        <div>
          <strong>{repairer.warrantyDays} days</strong>
          <span>Warranty</span>
        </div>
      </div>

      <section className="repair-section">
        <h2>Price list</h2>
        <div className="price-table">
          {repairer.services.map((s) => (
            <div className="price-row" key={s.id}>
              <div>
                <strong>{s.name}</strong>
                <small>
                  {s.duration}
                  {s.afterDiagnosis ? " · Price after diagnosis" : ""} · {s.warrantyDays} days warranty
                </small>
              </div>
              <span>From {formatNaira(s.fromPrice)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="repair-section">
        <h2>Customer reviews</h2>
        <div className="reviews-list">
          {reviews.map((r) => (
            <article className="review-card" key={r.id}>
              <header>
                <strong>{r.customerName}</strong>
                <span className="review-rating">
                  <Star aria-hidden="true" /> {r.rating.toFixed(1)}
                </span>
                <time>{r.date}</time>
              </header>
              <p>{r.comment}</p>
            </article>
          ))}
          {reviews.length === 0 && <p>No reviews yet.</p>}
        </div>
      </section>
    </div>
  );
}

export function BookRepairPage({ presetRepairer }: { presetRepairer?: string }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [device, setDevice] = useState<DeviceType | "">("");
  const [problem, setProblem] = useState<ProblemType | "">("");
  const [description, setDescription] = useState("");
  const [repairerId, setRepairerId] = useState(presetRepairer ?? "");
  const [day, setDay] = useState<"today" | "tomorrow">("today");
  const [pickup, setPickup] = useState<"walk-in" | "pickup">("walk-in");
  const [paying, setPaying] = useState(false);
  const [customerName, setCustomerName] = useState("Guest Customer");

  const selectedRepairer = repairerId ? getRepairer(repairerId) : undefined;
  const matchedService =
    selectedRepairer && device && problem ? estimateServicePrice(selectedRepairer, device, problem) : undefined;
  const estimated = matchedService?.fromPrice ?? 0;
  const split = splitDeposit(BOOKING_DEPOSIT);

  const rankedRepairers = useMemo(() => {
    const list = (!device
      ? [...repairers]
      : repairers.filter((r) => r.devices.includes(device as DeviceType))
    ).map((r) => ({
      repairer: r,
      service:
        device && problem
          ? estimateServicePrice(r, device as DeviceType, problem as ProblemType)
          : r.services[0],
    }));
    list.sort(
      (a, b) =>
        b.repairer.rating - a.repairer.rating ||
        (a.service?.fromPrice ?? Number.MAX_SAFE_INTEGER) -
          (b.service?.fromPrice ?? Number.MAX_SAFE_INTEGER),
    );
    return list;
  }, [device, problem]);

  const confirmPay = () => {
    if (!selectedRepairer || !device || !problem) return;
    setPaying(true);
    window.setTimeout(() => {
      const id = nextBookingId();
      saveBooking({
        id,
        repairerId: selectedRepairer.id,
        customerName,
        device,
        problem,
        description,
        deposit: BOOKING_DEPOSIT,
        estimatedPrice: estimated,
        status: "Booked",
        date: day === "today" ? "Today" : "Tomorrow",
        timeSlot: "Flexible",
        pickup,
        createdAt: new Date().toISOString(),
      });
      setPaying(false);
      navigate({ to: "/repairs/track/$id", params: { id } });
    }, 1400);
  };

  return (
    <div className="repair-page book-repair-page">
      <h1>Book a repair</h1>
      <p className="book-steps">Step {step} of 6</p>

      {step === 1 && (
        <section className="book-step">
          <h2>Choose device type</h2>
          <div className="choice-grid">
            {DEVICES.map((d) => (
              <button className={device === d ? "is-active" : ""} key={d} onClick={() => setDevice(d)} type="button">
                {d}
              </button>
            ))}
          </div>
          <Button disabled={!device} onClick={() => setStep(2)}>
            Continue
          </Button>
        </section>
      )}

      {step === 2 && (
        <section className="book-step">
          <h2>Choose problem</h2>
          <div className="choice-grid">
            {PROBLEMS.map((p) => (
              <button className={problem === p ? "is-active" : ""} key={p} onClick={() => setProblem(p)} type="button">
                {p}
              </button>
            ))}
          </div>
          <div className="step-nav">
            <Button onClick={() => setStep(1)} variant="outline">
              Back
            </Button>
            <Button disabled={!problem} onClick={() => setStep(3)}>
              Continue
            </Button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="book-step">
          <h2>Describe the problem</h2>
          <label>
            Your name
            <Input onChange={(e) => setCustomerName(e.target.value)} value={customerName} />
          </label>
          <label>
            Details
            <textarea
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Cracked screen after drop, still powers on..."
              rows={4}
              value={description}
            />
          </label>
          <p className="muted">Photo upload is optional in this Phase 1 demo.</p>
          <div className="step-nav">
            <Button onClick={() => setStep(2)} variant="outline">
              Back
            </Button>
            <Button onClick={() => setStep(4)}>Continue</Button>
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="book-step">
          <h2>Choose a repairer</h2>
          <div className="repairer-grid">
            {rankedRepairers.map(({ repairer: r, service }) => (
              <button
                className={`repairer-select-card${repairerId === r.slug || repairerId === r.id ? " is-active" : ""}`}
                key={r.id}
                onClick={() => setRepairerId(r.slug)}
                type="button"
              >
                <strong>
                  {r.name} · {r.rating.toFixed(1)}★
                </strong>
                <span>
                  {r.shopNumber} · {service ? `From ${formatNaira(service.fromPrice)}` : "Pricing on request"}
                </span>
              </button>
            ))}
          </div>
          <div className="step-nav">
            <Button onClick={() => setStep(3)} variant="outline">
              Back
            </Button>
            <Button disabled={!repairerId} onClick={() => setStep(5)}>
              Continue
            </Button>
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="book-step">
          <h2>Date & drop-off</h2>
          <div className="choice-grid two">
            <button className={day === "today" ? "is-active" : ""} onClick={() => setDay("today")} type="button">
              Today
            </button>
            <button className={day === "tomorrow" ? "is-active" : ""} onClick={() => setDay("tomorrow")} type="button">
              Tomorrow
            </button>
            <button className={pickup === "walk-in" ? "is-active" : ""} onClick={() => setPickup("walk-in")} type="button">
              I will bring it to the shop
            </button>
            <button className={pickup === "pickup" ? "is-active" : ""} onClick={() => setPickup("pickup")} type="button">
              Repairer should pick it up
            </button>
          </div>
          <div className="step-nav">
            <Button onClick={() => setStep(4)} variant="outline">
              Back
            </Button>
            <Button onClick={() => setStep(6)}>Continue</Button>
          </div>
        </section>
      )}

      {step === 6 && selectedRepairer && (
        <section className="book-step">
          <h2>Pay booking deposit</h2>
          <div className="payment-summary">
            <div>
              <span>Booking deposit</span>
              <strong>{formatNaira(BOOKING_DEPOSIT)}</strong>
            </div>
            <div>
              <span>Estimated repair</span>
              <strong>From {formatNaira(estimated)}</strong>
            </div>
            <div>
              <span>Balance in shop</span>
              <strong>{formatNaira(Math.max(0, estimated - BOOKING_DEPOSIT))}</strong>
            </div>
            <p className="muted">
              Pay balance in shop after repair (cash or transfer to repairer). Online deposit is split: Platform{" "}
              {formatNaira(split.platform)} · Repairer {formatNaira(split.repairer)}.
            </p>
          </div>
          <div className="step-nav">
            <Button onClick={() => setStep(5)} variant="outline">
              Back
            </Button>
            <Button disabled={paying} onClick={confirmPay}>
              {paying ? "Processing Paystack..." : `Confirm & Pay ${formatNaira(BOOKING_DEPOSIT)}`}
            </Button>
          </div>
          {paying && (
            <div className="paystack-modal" role="status">
              <div className="paystack-card">
                <p className="eyebrow">Paystack (test)</p>
                <h3>Secure payment</h3>
                <p>Card / Bank / USSD · Deposit {formatNaira(BOOKING_DEPOSIT)}</p>
                <div className="paystack-spinner" />
                <small>Simulated checkout — no real charge</small>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export function TrackRepairPage({ id }: { id: string }) {
  const [booking, setBooking] = useState(() => getBooking(id));
  const repairer = booking ? getRepairer(booking.repairerId) : undefined;

  useEffect(() => {
    setBooking(getBooking(id));
  }, [id]);

  if (!booking || !repairer) {
    return (
      <div className="repair-page">
        <h1>Booking not found</h1>
        <p>Check your Booking ID or open Bookings from the menu.</p>
        <Link to="/bookings">My bookings</Link>
      </div>
    );
  }

  const stageIndex = STATUS_FLOW.indexOf(booking.status);

  return (
    <div className="repair-page">
      <div className="booking-success">
        <Check aria-hidden="true" />
        <h1>Booking {booking.id}</h1>
        <p>
          {repairer.name} · {booking.device} · {booking.problem}
        </p>
        <p className="muted">
          Deposit paid {formatNaira(booking.deposit)}. Pay remaining balance in shop after repair.
        </p>
        <a className="btn-primary-link" href={`https://wa.me/${repairer.whatsapp}`} rel="noreferrer" target="_blank">
          WhatsApp repairer
        </a>
        <p>
          <MapPin aria-hidden="true" /> {repairer.shopNumber}, {repairer.location}
        </p>
      </div>

      <section className="repair-section">
        <h2>Status</h2>
        <ol className="status-timeline">
          {STATUS_FLOW.map((status, index) => (
            <li className={index <= stageIndex ? "is-done" : ""} key={status}>
              <span className="dot" />
              <div>
                <strong>{status}</strong>
                {index === stageIndex && <small>Current</small>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function BookingsPage() {
  const [items, setItems] = useState(() => loadBookings());
  useEffect(() => {
    setItems(loadBookings());
  }, []);

  return (
    <div className="repair-page">
      <h1>My bookings</h1>
      {items.length === 0 ? (
        <p>
          No bookings yet. <Link to="/repairs/book">Book a repair</Link>
        </p>
      ) : (
        <div className="bookings-list">
          {items.map((b) => {
            const r = getRepairer(b.repairerId);
            return (
              <Link className="booking-row" key={b.id} params={{ id: b.id }} to="/repairs/track/$id">
                <div>
                  <strong>{b.id}</strong>
                  <span>
                    {b.device} · {b.problem}
                  </span>
                  <small>
                    {r?.name} · {b.status}
                  </small>
                </div>
                <ArrowRight aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function RepairerOnboardPage() {
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    storeName: "",
    shopNumber: "",
    phone: "",
    bankName: "",
    accountNumber: "",
    experience: "3",
    devices: ["iPhone", "Samsung"] as string[],
  });

  const toggleDevice = (d: string) => {
    setForm((f) => ({
      ...f,
      devices: f.devices.includes(d) ? f.devices.filter((x) => x !== d) : [...f.devices, d],
    }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setPaying(true);
    window.setTimeout(() => {
      setRepairerSession("fixit-lab");
      setPaying(false);
      navigate({ to: "/repairs/dashboard" });
    }, 1600);
  };

  return (
    <div className="repair-page">
      <h1>Create repairer profile</h1>
      <p className="muted">Monthly shop rent {formatNaira(MONTHLY_RENT)} activates your listing. Paystack subaccount is created for splits.</p>
      <form className="onboard-form" onSubmit={submit}>
        <label>
          Full name
          <Input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        </label>
        <label>
          Store name
          <Input required placeholder="e.g. FixIt Lab" value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} />
        </label>
        <label>
          Shop number
          <Input required placeholder="Block L Shop 14" value={form.shopNumber} onChange={(e) => setForm({ ...form, shopNumber: e.target.value })} />
        </label>
        <label>
          Phone / WhatsApp
          <Input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </label>
        <label>
          Bank name
          <Input required value={form.bankName} onChange={(e) => setForm({ ...form, bankName: e.target.value })} />
        </label>
        <label>
          Account number
          <Input required value={form.accountNumber} onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} />
        </label>
        <label>
          Years of experience
          <Input type="number" min={0} value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
        </label>
        <fieldset>
          <legend>What you fix</legend>
          <div className="choice-grid">
            {DEVICES.map((d) => (
              <button className={form.devices.includes(d) ? "is-active" : ""} key={d} onClick={() => toggleDevice(d)} type="button">
                {d}
              </button>
            ))}
          </div>
        </fieldset>
        <Button disabled={paying} type="submit">
          {paying ? "Creating Paystack subaccount & paying rent..." : `Create profile & pay ${formatNaira(MONTHLY_RENT)}`}
        </Button>
      </form>
      {paying && (
        <div className="paystack-modal">
          <div className="paystack-card">
            <p className="eyebrow">Paystack (test)</p>
            <h3>Monthly rent {formatNaira(MONTHLY_RENT)}</h3>
            <div className="paystack-spinner" />
            <small>Simulated subaccount + rent payment</small>
          </div>
        </div>
      )}
    </div>
  );
}

export function RepairerDashboardPage() {
  const session = getRepairerSession();
  const repairer = getRepairer(session || "fixit-lab") ?? repairers[0];
  const [bookings, setBookings] = useState(() =>
    loadBookings().filter((booking) => booking.repairerId === repairer?.id),
  );

  if (!repairer) {
    return (
      <div className="repair-page">
        <h1>Repairer unavailable</h1>
        <p>No repairer profile is available yet.</p>
      </div>
    );
  }

  const advance = (id: string) => {
    const b = getBooking(id);
    if (!b) return;
    const idx = STATUS_FLOW.indexOf(b.status);
    const nextStatus = STATUS_FLOW[idx + 1];
    if (!nextStatus) return;
    updateBookingStatus(id, nextStatus);
    setBookings(loadBookings().filter((x) => x.repairerId === repairer.id));
  };

  return (
    <div className="repair-page dashboard-page">
      <h1>Repairer dashboard</h1>
      <p className="muted">
        Signed in as {repairer.name} · <Link to="/repairs/onboard">Switch / onboard</Link>
      </p>
      <div className="dash-cards">
        <div>
          <strong>{bookings.length}</strong>
          <span>Bookings</span>
        </div>
        <div>
          <strong>{formatNaira(bookings.reduce((s, b) => s + b.deposit, 0))}</strong>
          <span>Deposit earnings</span>
        </div>
        <div>
          <strong>{bookings.filter((b) => b.status !== "Completed").length}</strong>
          <span>Pending</span>
        </div>
        <div>
          <strong>{repairer.rating.toFixed(1)}</strong>
          <span>Rating</span>
        </div>
      </div>
      <section className="repair-section">
        <h2>Bookings</h2>
        <div className="bookings-list">
          {bookings.map((b) => (
            <div className="booking-row static" key={b.id}>
              <div>
                <strong>{b.id}</strong>
                <span>
                  {b.customerName} · {b.device} · {b.problem}
                </span>
                <small>
                  {b.status} · {formatNaira(b.estimatedPrice)}
                </small>
              </div>
              {b.status !== "Completed" && (
                <Button onClick={() => advance(b.id)} size="sm" variant="outline">
                  Advance status
                </Button>
              )}
            </div>
          ))}
          {bookings.length === 0 && <p>No bookings for this shop yet.</p>}
        </div>
      </section>
      <section className="repair-section">
        <h2>Subscription</h2>
        <p>
          Plan {formatNaira(MONTHLY_RENT)}/month · Next: {repairer.nextRentDate} · {repairer.rentActive ? "Active" : "Inactive"}
        </p>
      </section>
    </div>
  );
}
