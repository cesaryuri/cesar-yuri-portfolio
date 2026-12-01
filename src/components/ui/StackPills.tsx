interface Props {
  items: string[];
  limit?: number;
  compact?: boolean;
}

export function StackPills({ items, limit, compact = false }: Props) {
  const visible = limit ? items.slice(0, limit) : items;
  return (
    <div className="stack-list" style={compact ? { marginBottom: 0 } : undefined}>
      {visible.map((tech) => (
        <span className="stack-pill" key={tech}>
          {tech}
        </span>
      ))}
    </div>
  );
}
