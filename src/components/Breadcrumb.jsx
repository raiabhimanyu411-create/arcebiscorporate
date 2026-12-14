import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function Breadcrumb({ items, inverse = false }) {
  return (
    <nav className={`breadcrumb ${inverse ? 'is-inverse' : ''}`} aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={item.label}>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            {i < items.length - 1 && <Icon name="chevron" size={14} strokeWidth={2} className="breadcrumb__sep" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
