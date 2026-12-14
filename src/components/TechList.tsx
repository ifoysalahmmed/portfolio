interface TechListProps {
  items: readonly string[];
  className?: string;
}

export const TechList = ({ items, className = '' }: TechListProps) => (
  <ul className={className}>
    {items.map((item, index) => (
      <li key={item} className="inline">
        <span className="whitespace-nowrap">
          {item}
          {index < items.length - 1 && (
            <span
              aria-hidden="true"
              className="mr-2 ml-3 inline-block size-1 rounded-full bg-haze align-middle"
            />
          )}
        </span>{' '}
      </li>
    ))}
  </ul>
);
