import { useMemo, useState } from 'react';
import components from '@/src/shared/component-catalog.json';

export const useComponentList = () => {
  const [query, setQuery] = useState('');

  const componentSections = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filteredComponents = components
      .filter((component) =>
        [component.name, component.description, ...component.keywords]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .sort((a, b) => a.name.localeCompare(b.name));

    const grouped = filteredComponents.reduce<Record<string, typeof components>>(
      (groups, component) => {
        const letter = component.name[0].toUpperCase();
        groups[letter] ??= [];
        groups[letter].push(component);
        return groups;
      },
      {},
    );

    return Object.entries(grouped).map(([title, data]) => ({ title, data }));
  }, [query]);

  const hasNoResults = query.trim().length > 0 && componentSections.length === 0;

  return { query, setQuery, componentSections, hasNoResults };
};
