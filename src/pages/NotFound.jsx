import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1 className="section-title">
          We couldn't count this one. <span className="accent">Let's get you back.</span>
        </h1>
        <div className="btn-row">
          <Link to="/" className="btn btn--primary">
            Go to Home <Icon name="arrow" size={20} strokeWidth={2} />
          </Link>
          <Link to="/solutions" className="btn btn--secondary">
            View Solutions
          </Link>
        </div>
      </div>
    </section>
  );
}
