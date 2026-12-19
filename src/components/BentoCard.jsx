export function BentoCard({ children, className = '', as = 'div', ...props }) {
  const Tag = as;

  return (
    <Tag className={`bento-card rounded-xl overflow-hidden ${className}`} {...props}>
      {children}
    </Tag>
  );
}
