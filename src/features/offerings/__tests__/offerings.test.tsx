import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { siteConfig, type SiteConfig } from '@/config/site.config';
import { Offerings } from '../components/Offerings';
import { getOfferingDetails } from '../lib/offeringDetails';

const links = { whatsapp: 'https://wa.me/1', booking: '#book' };

describe('getOfferingDetails', () => {
  it('marks the first session as free and bookable', () => {
    const d = getOfferingDetails('freeSession', siteConfig, links);
    expect(d.isFree).toBe(true);
    expect(d.href).toBe('#book');
  });

  it('sends individual sessions to the calendar and the rest to WhatsApp', () => {
    expect(getOfferingDetails('individual', siteConfig, links).href).toBe('#book');
    expect(getOfferingDetails('group', siteConfig, links).href).toBe('https://wa.me/1');
    expect(getOfferingDetails('inPerson', siteConfig, links).href).toBe('https://wa.me/1');
  });
});

describe('Offerings', () => {
  it('never invents prices: missing ones show [A PREENCHER]', () => {
    const config: SiteConfig = {
      ...siteConfig,
      offerings: { ...siteConfig.offerings, individual: { price: null, length: null } },
    };
    render(<Offerings config={config} />);
    const rows = screen.getAllByRole('listitem');
    const individual = rows.find((r) => within(r).queryByText('Individual sessions'));
    expect(individual).toBeDefined();
    expect(within(individual!).getByText('[A PREENCHER: price]')).toBeInTheDocument();
    expect(within(individual!).getByText('[A PREENCHER: length]')).toBeInTheDocument();
  });

  it('shows real prices once they are configured', () => {
    const config: SiteConfig = {
      ...siteConfig,
      offerings: {
        ...siteConfig.offerings,
        individual: { price: '$95', length: '60 min' },
      },
    };
    render(<Offerings config={config} />);
    expect(screen.getByText('$95')).toBeInTheDocument();
    expect(screen.getByText('60 min')).toBeInTheDocument();
  });

  it('shows the free session as Free', () => {
    render(<Offerings />);
    expect(screen.getByText('Free')).toBeInTheDocument();
  });
});
