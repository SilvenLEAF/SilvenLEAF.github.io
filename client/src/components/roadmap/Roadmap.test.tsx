import { fireEvent, render, screen, within } from '@testing-library/react';
import Roadmap from './Roadmap';
import roadmap from '../../data/roadmap.json';
import futureSkills from '../../data/dreamskills.json';

test('checks the access code before showing the journey', () => {
  render(<Roadmap />);
  const input = screen.getByLabelText('Your password');
  fireEvent.change(input, { target: { value: 'wrong password' } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  expect(screen.getByRole('alert')).toHaveTextContent(/password doesn’t match/i);
  expect(screen.queryByRole('heading', { name: roadmap.title })).not.toBeInTheDocument();
  fireEvent.change(input, { target: { value: roadmap.accessCode } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  expect(screen.getByRole('heading', { name: roadmap.title })).toBeInTheDocument();
});

test('saves checklist progress and restores it after reopening', () => {
  localStorage.clear();
  const view = render(<Roadmap />);
  fireEvent.change(screen.getByLabelText('Your password'), { target: { value: roadmap.accessCode } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  const item = roadmap.chapters[0].milestones[0].checklist[0].items[0];
  const checkbox = screen.getByLabelText(item.label);
  expect(checkbox).not.toBeChecked();
  const overall = screen.getByRole('progressbar', { name: 'Overall checklist progress' });
  expect(overall).toHaveAttribute('aria-valuenow', '0');
  fireEvent.click(checkbox);
  expect(overall).toHaveAttribute('aria-valuetext', expect.stringMatching(/^1 of \d+ steps completed$/));
  expect(checkbox).toBeChecked();
  expect(screen.getByRole('progressbar', { name: 'Data Structures & Algorithms checklist progress' })).toHaveAttribute('aria-valuenow', '1');
  view.unmount();
  render(<Roadmap />);
  fireEvent.change(screen.getByLabelText('Your password'), { target: { value: roadmap.accessCode } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  expect(screen.getByLabelText(item.label)).toBeChecked();
  localStorage.clear();
});

test('all milestones have uniquely identified checklist items and DSA has nine topics', () => {
  const chapterIds = new Set<string>();
  for (const chapter of roadmap.chapters) {
    expect(chapterIds.has(chapter.id)).toBe(false);
    chapterIds.add(chapter.id);
    const milestoneIds = new Set<string>();
    for (const milestone of chapter.milestones) {
      expect(milestoneIds.has(milestone.id)).toBe(false);
      milestoneIds.add(milestone.id);
      expect(milestone.checklist.length).toBeGreaterThan(0);
      const groupIds = new Set<string>();
      for (const group of milestone.checklist) {
        expect(groupIds.has(group.id)).toBe(false);
        groupIds.add(group.id);
        expect(group.items.length).toBeGreaterThan(0);
        expect(new Set(group.items.map(item => item.id)).size).toBe(group.items.length);
      }
    }
  }
  expect(roadmap.chapters[0].milestones.find(milestone => milestone.tag === 'DSA')?.checklist).toHaveLength(9);
});

test('reset requires confirmation, clears saved progress and survives reopening', () => {
  localStorage.clear();
  const view = render(<Roadmap />);
  fireEvent.change(screen.getByLabelText('Your password'), { target: { value: roadmap.accessCode } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  const item = roadmap.chapters[0].milestones[0].checklist[0].items[0];
  fireEvent.click(screen.getByLabelText(item.label));
  expect(screen.getByLabelText(item.label)).toBeChecked();
  fireEvent.click(screen.getByRole('button', { name: /reset progress/i }));
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(screen.getByLabelText(item.label)).toBeChecked();
  fireEvent.click(screen.getByRole('button', { name: /reset progress/i }));
  fireEvent.click(screen.getByRole('button', { name: 'Yes, reset' }));
  expect(screen.getByLabelText(item.label)).not.toBeChecked();
  expect(screen.getByRole('progressbar', { name: 'Overall checklist progress' })).toHaveAttribute('aria-valuenow', '0');
  view.unmount();
  render(<Roadmap />);
  fireEvent.change(screen.getByLabelText('Your password'), { target: { value: roadmap.accessCode } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  expect(screen.getByLabelText(item.label)).not.toBeChecked();
  localStorage.clear();
});

test('can show and hide the password', () => {
  render(<Roadmap />);
  const input = screen.getByLabelText('Your password');
  expect(input).toHaveAttribute('type', 'password');
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
  expect(input).toHaveAttribute('type', 'text');
  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));
  expect(input).toHaveAttribute('type', 'password');
});


test('renders the future skills configured in JSON', () => {
  render(<Roadmap />);
  fireEvent.change(screen.getByLabelText('Your password'), { target: { value: roadmap.accessCode } });
  fireEvent.click(screen.getByRole('button', { name: /open the journey/i }));
  expect(screen.getByRole('heading', { name: futureSkills.title })).toBeInTheDocument();
  const futureSection = within(screen.getByRole('region', { name: futureSkills.title }));
  for (const section of futureSkills.sections) {
    expect(futureSection.getByRole('heading', { name: section.title })).toBeInTheDocument();
    for (const skill of section.skills.filter(skill => skill.trim())) expect(futureSection.getAllByText(skill).length).toBeGreaterThan(0);
  }
});
