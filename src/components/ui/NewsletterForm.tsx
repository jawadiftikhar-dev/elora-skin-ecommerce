import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { useUIStore } from '../../stores/useUIStore';

const schema = z.object({
  email: z.string().trim().min(1, 'Enter your email address.').email('Enter a valid email address.'),
});

type FormValues = z.infer<typeof schema>;

export const NewsletterForm = ({ tone = 'light' }: { tone?: 'light' | 'dark' }) => {
  const [subscribed, setSubscribed] = useState(false);
  const addToast = useUIStore((state) => state.addToast);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: '' } });

  const onSubmit = handleSubmit(async ({ email }) => {
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    setSubscribed(true);
    reset();
    addToast({
      tone: 'success',
      title: 'You’re on the list.',
      description: `${email} was subscribed in this demo. No email will be sent.`,
    });
  });

  if (subscribed) {
    return (
      <div className={`newsletter__success newsletter__success--${tone}`} role="status">
        <Check size={18} aria-hidden="true" />
        <div>
          <strong>Thank you — you are on the demo list.</strong>
          <p>No marketing email will be sent from this demonstration.</p>
        </div>
        <button type="button" className="text-link" onClick={() => setSubscribed(false)}>Use another email</button>
      </div>
    );
  }

  return (
    <form className={`newsletter ${tone === 'dark' ? 'newsletter--dark' : ''}`.trim()} onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="newsletter__input-row">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'newsletter-error' : 'newsletter-note'}
          {...register('email')}
        />
        <button type="submit" className="newsletter__submit" disabled={isSubmitting} aria-label="Subscribe to the newsletter">
          {isSubmitting ? 'Joining…' : 'Join the list'} <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
      {errors.email && <p id="newsletter-error" className="newsletter__error" role="alert">{errors.email.message}</p>}
      <p id="newsletter-note" className="newsletter__note">
        Demonstration only — no emails are stored or sent. Unsubscribe information would appear here in production.
      </p>
    </form>
  );
};
