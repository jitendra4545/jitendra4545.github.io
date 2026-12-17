import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

function renderPortfolio(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

beforeEach(() => {
  window.localStorage.clear();
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

test('renders the required navigation in order', () => {
  renderPortfolio();
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  expect(within(nav).getAllByRole('link').map(link => link.textContent.trim())).toEqual([
    'Home', 'About', 'Skills', 'Projects', 'Contact', 'Resume',
  ]);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Jitendra Kumar\s*Ghadei/);
  expect(screen.getByText('Soft skills')).toBeInTheDocument();
});

test('keeps exactly four projects with individual public links', () => {
  const { container } = renderPortfolio();
  const cards = container.querySelectorAll('#project .project-card');
  expect(cards).toHaveLength(4);
  const urls = [
    'https://trifitxps.com/',
    'https://play.google.com/store/apps/details?id=com.trifit.wellness&pcampaignid=web_share',
    'https://edupro-jitendra4545s-projects.vercel.app/',
    'https://frontend-jitendra4545.vercel.app/',
  ];
  cards.forEach((card, index) => {
    const link = card.querySelector('.project-demo');
    expect(link).toHaveAttribute('href', urls[index]);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

test('both resume links reference the same PDF and request a download', () => {
  renderPortfolio();
  const links = screen.getAllByRole('link', { name: 'Resume' });
  expect(links).toHaveLength(2);
  expect(links[0].getAttribute('href')).toBe(links[1].getAttribute('href'));
  const requests = [];
  jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
    requests.push({ href: this.getAttribute('href'), filename: this.download });
  });
  links.forEach(link => {
    expect(link).toHaveAttribute('target', '_blank');
    link.addEventListener('click', event => event.preventDefault(), { once: true });
    fireEvent.click(link);
  });
  expect(requests).toEqual(links.map(link => ({
    href: link.getAttribute('href'), filename: 'Jitendra_Kumar_Ghadei_Resume.pdf',
  })));
});

test('switches theme and toggles the mobile menu', () => {
  renderPortfolio();
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');
  fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
  expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
});

test('retains the existing standalone project route', () => {
  renderPortfolio('/project');
  expect(screen.getByRole('heading', { name: 'Projects', level: 2 })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/#home');
});
