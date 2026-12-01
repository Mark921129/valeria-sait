import { usePortfolioPanel } from '../context/PortfolioPanel';

export function OpenPortfolioButton({ children, className = 'btn-primary', ...rest }) {
  const { openPortfolio } = usePortfolioPanel();
  return (
    <button type="button" className={className} onClick={() => openPortfolio()} {...rest}>
      {children}
    </button>
  );
}