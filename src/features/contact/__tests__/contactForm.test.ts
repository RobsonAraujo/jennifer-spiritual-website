import { describe, expect, it } from 'vitest';
import {
  buildContactMailto,
  buildContactWhatsApp,
  composeContactNote,
  hasErrors,
  validateContactForm,
} from '../lib/contactForm';

const messages = {
  nameRequired: 'name required',
  messageRequired: 'message required',
  messageTooShort: 'too short',
};

describe('validateContactForm', () => {
  it('requires name and message', () => {
    const errors = validateContactForm({ name: ' ', preference: '', message: '' }, messages);
    expect(errors).toEqual({ name: 'name required', message: 'message required' });
    expect(hasErrors(errors)).toBe(true);
  });

  it('asks for a few more words on very short messages', () => {
    const errors = validateContactForm({ name: 'Ana', preference: '', message: 'hi' }, messages);
    expect(errors).toEqual({ message: 'too short' });
  });

  it('passes a complete form', () => {
    const errors = validateContactForm(
      { name: 'Ana', preference: '', message: 'I would like to talk about discernment.' },
      messages,
    );
    expect(hasErrors(errors)).toBe(false);
  });
});

describe('composeContactNote', () => {
  it('includes message, preference and signature', () => {
    const note = composeContactNote({
      name: ' Ana ',
      preference: 'Group circles',
      message: ' Hello, I am curious. ',
    });
    expect(note).toBe(
      "Hi Jennifer,\n\nHello, I am curious.\n\nI'm interested in: Group circles\n— Ana",
    );
  });

  it('skips the preference line when none was chosen', () => {
    const note = composeContactNote({ name: 'Ana', preference: '', message: 'Hello there friend' });
    expect(note).not.toContain("I'm interested in");
  });
});

describe('channel links', () => {
  const values = { name: 'Ana', preference: '', message: 'Hello there friend' };

  it('builds a mailto with subject and encoded body', () => {
    const url = buildContactMailto(values, 'jennifer@example.com', 'First note');
    expect(url.startsWith('mailto:jennifer@example.com?subject=First%20note&body=')).toBe(true);
    expect(decodeURIComponent(url.split('body=')[1] ?? '')).toContain('Hello there friend');
  });

  it('builds a WhatsApp link with the same note', () => {
    const url = buildContactWhatsApp(values, '+1 (978) 761-6137');
    expect(url.startsWith('https://wa.me/19787616137?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1] ?? '')).toContain('— Ana');
  });
});
