import React, { useEffect, useId, useRef, useState } from 'react';
import { MessageSquare, Phone, Send, X } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../data/aivoraContent';

const DEFAULT_SMS_BODY = "Hi Azurpath Digital, I'd like to learn more about your AI agents.";
const SMS_BASE = 'sms:+13682689912?&body=';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const dialogId = useId();
  const titleId = useId();
  const inputId = useId();

  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const frame = requestAnimationFrame(() => {
        textareaRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerButtonRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const smsText = message.trim() || DEFAULT_SMS_BODY;
  const smsHref = `${SMS_BASE}${encodeURIComponent(smsText)}`;

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          id={dialogId}
          role="dialog"
          aria-labelledby={titleId}
          className="mb-3 flex max-h-[calc(100dvh-5.5rem)] w-[calc(100vw-2rem)] max-w-[376px] flex-col overflow-hidden rounded-sm border border-[#526777]/65 bg-[#F4F1EB] text-[#101820] shadow-[0_24px_48px_-12px_rgba(16,24,32,0.45)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 bg-[#101820] px-5 py-4 text-[#F4F1EB]">
            <div>
              <h2 id={titleId} className="font-display text-sm font-semibold tracking-[-0.01em]">
                Chat 24/7 · Azurpath Digital
              </h2>
              <p className="mt-0.5 text-xs text-[#AAB9C1]">
                Text or call our team anytime
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Chat 24/7 panel"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#AAB9C1] aivora-transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-5 space-y-4">
            <div className="rounded-sm border border-[#AAB9C1]/50 bg-white p-4">
              <p className="text-sm leading-[1.6] text-[#101820]">
                Hello, and welcome to Azurpath Digital. Write a short note below and continue in your
                device&apos;s messaging app, or call us directly.
              </p>
            </div>

            <div>
              <label
                htmlFor={inputId}
                className="block text-xs font-semibold text-[#101820]"
              >
                Your message <span className="font-normal text-[#526777]">(optional)</span>
              </label>
              <textarea
                ref={textareaRef}
                id={inputId}
                rows={3}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={DEFAULT_SMS_BODY}
                className="mt-2 block w-full resize-none rounded-sm border border-[#AAB9C1]/70 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-[#526777]/65 focus:border-[#101820] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#526777]"
              />
            </div>

            <div className="space-y-2.5">
              <a
                href={smsHref}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#101820] px-4 py-3 text-sm font-medium text-[#F4F1EB] aivora-transition hover:bg-[#526777] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Continue by text message
              </a>
              <p className="text-[11px] leading-[1.5] text-[#526777]">
                This opens your own messaging app with your note prefilled. Press Send there
                to deliver your text to {CONTACT_PHONE_DISPLAY}.
              </p>
            </div>

            <div className="border-t border-[#AAB9C1]/45 pt-3.5">
              <a
                href={CONTACT_PHONE_HREF}
                className="flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#AAB9C1] bg-white px-4 py-2 text-sm font-medium tabular-nums text-[#101820] aivora-transition hover:border-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777]"
              >
                <Phone className="h-4 w-4 text-[#526777]" aria-hidden="true" />
                Call {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <div className="flex justify-end">
        <button
          ref={triggerButtonRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={dialogId}
          aria-label={isOpen ? 'Close Chat 24/7' : 'Open Chat 24/7'}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm border border-[#526777]/80 bg-[#101820] px-5 py-3 text-sm font-semibold text-[#F4F1EB] shadow-[0_14px_30px_-8px_rgba(16,24,32,0.55)] whitespace-nowrap aivora-transition hover:border-[#AAB9C1] hover:bg-[#526777] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
        >
          <MessageSquare className="h-4 w-4 text-[#AAB9C1]" aria-hidden="true" />
          <span>Chat 24/7</span>
        </button>
      </div>
    </div>
  );
};
