import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

const renderPortfolio = () => render(<MemoryRouter><Portfolio /></MemoryRouter>);

test('renders the Charlie project in the portfolio grid', () => {
  renderPortfolio();

  const projectHeading = screen.getByRole('heading', { name: /charlie intelligence platform/i });
  const projectCard = projectHeading.closest('article');

  expect(projectHeading).toBeInTheDocument();
  expect(projectCard).not.toBeNull();
  expect(within(projectCard).queryByRole('link', { name: /source code/i })).not.toBeInTheDocument();
  expect(within(projectCard).getByText('Private repository')).toBeInTheDocument();
  expect(within(projectCard).getByText('AWS CDK')).toBeInTheDocument();
});

test('switches between projects and certifications', async () => {
  renderPortfolio();

  const projectsTab = screen.getByRole('button', { name: 'Projects' });
  const certificationsTab = screen.getByRole('button', { name: 'Certifications' });

  expect(projectsTab).toHaveAttribute('aria-pressed', 'true');
  expect(certificationsTab).toHaveAttribute('aria-pressed', 'false');

  fireEvent.click(certificationsTab);

  expect(certificationsTab).toHaveAttribute('aria-pressed', 'true');
  expect(await screen.findByRole('heading', { name: 'AWS Certified Solutions Architect - Associate' })).toBeInTheDocument();
});

test('clearly separates live and private projects', () => {
  renderPortfolio();

  const healthcareCard = screen.getByRole('heading', { name: 'Healthcare Referral Demo Platform' }).closest('article');
  const dataLabCard = screen.getByRole('heading', { name: 'Data Engineering Prep Lab' }).closest('article');

  expect(within(healthcareCard).getByText('Private prototype')).toBeInTheDocument();
  expect(within(healthcareCard).queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument();
  expect(within(dataLabCard).getByText('Live on GitHub Pages')).toBeInTheDocument();
  expect(within(dataLabCard).getByRole('link', { name: /live demo/i })).toHaveAttribute(
    'href',
    'https://gal-y.github.io/quantium-data-engineer-prep/'
  );
});

test('renders the contact form instead of the coming soon placeholder', () => {
  render(<Contact />);

  expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Message' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
});

test('introduces a graduate and links to the selected case studies', () => {
  render(<MemoryRouter><About /></MemoryRouter>);
  expect(screen.getByText(/UNSW graduate/)).toBeInTheDocument();
  expect(screen.queryByText(/seeking internship/i)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /health lens/i })).toHaveAttribute('href', '/blogPosts/projects/ai-capability-readiness');
  expect(screen.getByRole('link', { name: /codexlingo/i })).toHaveAttribute('href', '/blogPosts/projects/codexlingo');
});

test('filters projects without presenting private code as publicly accessible', () => {
  renderPortfolio();
  fireEvent.click(screen.getByRole('button', { name: 'Private' }));
  expect(screen.queryByRole('link', { name: /live demo|source code/i })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Source only' }));
  expect(screen.getByRole('heading', { name: 'Cloud Support Desk' })).toBeInTheDocument();
  expect(screen.queryByText('Private repository')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Live now' }));
  const codexlingo = screen.getByRole('heading', { name: 'Codexlingo' }).closest('article');
  expect(within(codexlingo).getByRole('link', { name: /live demo/i })).toHaveAttribute('href', 'https://d2bu40u85ik2rw.cloudfront.net/');
  expect(within(codexlingo).queryByRole('link', { name: /source code/i })).not.toBeInTheDocument();
});

test('groups interests with a personal contact link', () => {
  render(<MemoryRouter><About /></MemoryRouter>);
  const personal = within(screen.getByRole('region', { name: 'Beyond the keyboard' }));
  expect(personal.getAllByRole('listitem').map(item => item.textContent)).toEqual([
    'Playing piano', 'Lifting weights', 'Pickup basketball', 'Gaming with friends',
  ]);
  expect(personal.getByRole('link', { name: /get in touch/i })).toHaveAttribute('href', '/contact');
});

test('offers direct contact and confirms when the address is copied', async () => {
  const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
  const writeText = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
  try {
    render(<Contact />);
    const email = screen.getByRole('link', { name: 'galenyuan1@gmail.com' });
    expect(email).toHaveAttribute('href', 'mailto:galenyuan1@gmail.com');
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }));
    expect(writeText).toHaveBeenCalledWith('galenyuan1@gmail.com');
    expect(await screen.findByText('Copied!')).toBeInTheDocument();
  } finally {
    if (original) Object.defineProperty(navigator, 'clipboard', original);
    else delete navigator.clipboard;
  }
});
