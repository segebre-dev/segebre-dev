import { render, screen } from '@testing-library/react';
import { metadata as legalMetadata } from '../../../_layout/metadata';
import Counter21PrivacyPage, { metadata } from '.';

it('keeps the Counter21 policy out of search indexes', () => {
  const policy = { ...legalMetadata, ...metadata };
  expect(policy.robots).toMatchObject({
    index: false,
    googleBot: { index: false },
  });
});

it('identifies the app and provides a direct privacy contact', () => {
  render(<Counter21PrivacyPage />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Counter21 Privacy Policy' })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'hi@segebre.dev' })).toHaveAttribute(
    'href',
    'mailto:hi@segebre.dev'
  );
});
