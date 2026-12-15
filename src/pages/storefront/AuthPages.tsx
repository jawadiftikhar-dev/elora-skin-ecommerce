import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { DEMO_CREDENTIALS } from '../../config/site';
import { isValidPakistaniPhone } from '../../utils/format';
import { FormField, CheckboxField } from '../../components/ui/FormBits';
import { SmartImage } from '../../components/ui/SmartImage';
import { Logo } from '../../components/navigation/Logo';

const loginSchema = z.object({
  email: z.string().trim().min(1, 'Enter your email.').email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter the demo password.'),
});
type LoginValues = z.infer<typeof loginSchema>;

const AuthShell = ({ children, image, imageAlt }: { children: React.ReactNode; image: string; imageAlt: string }) => (
  <div className="auth-shell">
    <div className="auth-shell__media">
      <SmartImage src={image} alt={imageAlt} priority />
      <div className="auth-shell__quote">
        <Logo tone="light" />
        <p>“Skin behaves best when it is supported, not stripped.”</p>
        <span>Glowvia Skin Studio · demonstration</span>
      </div>
    </div>
    <div className="auth-shell__panel">
      <div className="auth-shell__top">
        <Link to="/" className="text-link"><ArrowRight size={13} style={{ transform: 'rotate(180deg)' }} /> Back to the store</Link>
        <span className="eyebrow">Demo access</span>
      </div>
      {children}
      <p className="auth-shell__note">
        Authentication is a frontend demonstration. Sessions are not secure production authorisation. Passwords are never stored in localStorage. Replace with a server-backed provider before launch.
      </p>
    </div>
  </div>
);

export const LoginPage = () => {
  usePageMeta({ title: 'Sign In (Demo) | Glowvia Skin', description: 'Sign in to the Glowvia Skin demonstration with a demo customer or admin account.', noIndex: true, path: '/login' });
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const session = useAccountStore((state) => state.session);
  const login = useAccountStore((state) => state.login);
  const loginDemo = useAccountStore((state) => state.loginDemo);
  const [error, setError] = useState('');
  const redirect = params.get('redirect');
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (session) navigate(session.role === 'admin' && redirect?.startsWith('/admin') ? redirect : redirect?.startsWith('/') ? redirect : session.role === 'admin' ? '/admin' : '/account', { replace: true });
  }, [session, navigate, redirect]);

  const submit = handleSubmit(async (values) => {
    setError('');
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    const result = login(values.email, values.password);
    if (!result.ok) {
      setError(result.error ?? 'Could not sign in.');
      return;
    }
    navigate(redirect?.startsWith('/') ? redirect : result.role === 'admin' ? '/admin' : '/account');
  });

  const useDemo = (role: 'customer' | 'admin') => {
    loginDemo(role);
    setValue('email', role === 'admin' ? DEMO_CREDENTIALS.admin.email : DEMO_CREDENTIALS.customer.email);
    setValue('password', DEMO_CREDENTIALS.customer.password);
    navigate(redirect?.startsWith('/') ? redirect : role === 'admin' ? '/admin' : '/account');
  };

  if (session) return <Navigate to={session.role === 'admin' ? '/admin' : '/account'} replace />;

  return (
    <AuthShell image="/images/brands/glowvia-atelier.webp" imageAlt="Glowvia Atelier cream jars on raw limestone">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to <em>Glowvia.</em></h1>
        <p className="auth-card__intro">Access your demo orders, addresses, wishlist and preferences.</p>

        <div className="demo-accounts">
          <div className="demo-account">
            <div>
              <strong>Demo customer</strong>
              <span>{DEMO_CREDENTIALS.customer.email}</span>
              <span>{DEMO_CREDENTIALS.customer.password}</span>
            </div>
            <button type="button" className="btn btn--outline btn--small" onClick={() => useDemo('customer')}>Use customer</button>
          </div>
          <div className="demo-account">
            <div>
              <strong>Demo admin</strong>
              <span>{DEMO_CREDENTIALS.admin.email}</span>
              <span>{DEMO_CREDENTIALS.customer.password}</span>
            </div>
            <button type="button" className="btn btn--outline btn--small" onClick={() => useDemo('admin')}>Use admin</button>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="form-grid">
          <FormField label="Email address" htmlFor="login-email" required error={errors.email?.message}>
            <input id="login-email" type="email" autoComplete="email" {...register('email')}  placeholder="customer@glowvia.example"/>
          </FormField>
          <FormField label="Password" htmlFor="login-password" required error={errors.password?.message}>
            <input id="login-password" type="password" autoComplete="current-password" {...register('password')}  placeholder="demo1234"/>
          </FormField>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="auth-card__row">
            <Link to="/contact" className="text-link">Forgot password?</Link>
            <span className="eyebrow">Demo only</span>
          </div>
          <button type="submit" className="btn btn--solid btn--full" disabled={isSubmitting}>
            <Lock size={14} /> {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="auth-card__switch">New here? <Link to="/register" className="inline-link">Create a demo account</Link></p>
        <p className="auth-card__switch"><Link to="/admin" className="inline-link">View the admin demo</Link> · <Link to="/order-tracking" className="inline-link">Track an order</Link></p>
      </div>
    </AuthShell>
  );
};

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.'),
  email: z.string().trim().min(1, 'Enter your email.').email('Enter a valid email address.'),
  phone: z.string().trim().min(1, 'Enter a phone number.').refine((value) => isValidPakistaniPhone(value), 'Enter a valid Pakistani mobile number.'),
  city: z.string().min(1, 'Choose a city.'),
  password: z.string().min(8, 'Use at least eight characters for this demo.'),
  confirm: z.string().min(1, 'Confirm the password.'),
  terms: z.boolean().refine((value) => value, 'Please accept the demo terms.'),
}).refine((values) => values.password === values.confirm, { message: 'Passwords do not match.', path: ['confirm'] });
type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterPage = () => {
  usePageMeta({ title: 'Create a Demo Account | Glowvia Skin', description: 'Create a local demonstration account for the Glowvia Skin storefront. No password is stored.', noIndex: true, path: '/register' });
  const navigate = useNavigate();
  const session = useAccountStore((state) => state.session);
  const registerAccount = useAccountStore((state) => state.register);
  const [error, setError] = useState('');
  const [terms, setTerms] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', phone: '', city: 'Islamabad', password: '', confirm: '', terms: false },
  });

  useEffect(() => {
    if (session) navigate('/account', { replace: true });
  }, [session, navigate]);

  const submit = handleSubmit(async (values) => {
    setError('');
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    const result = registerAccount({ name: values.name, email: values.email, phone: values.phone, city: values.city });
    if (!result.ok) {
      setError(result.error ?? 'Could not create the demo account.');
      return;
    }
    navigate('/account');
  });

  if (session) return <Navigate to="/account" replace />;

  return (
    <AuthShell image="/images/brands/ruh-botanica.webp" imageAlt="Botanical cleanser and tulsi on ivory plaster">
      <div className="auth-card">
        <p className="eyebrow">Join the demonstration</p>
        <h1>Create a <em>demo account.</em></h1>
        <p className="auth-card__intro">This creates a local customer record and signs you in. It is not a production account and no password is stored.</p>
        <form onSubmit={submit} noValidate className="form-grid">
          <FormField label="Full name" htmlFor="register-name" required error={errors.name?.message}><input id="register-name" autoComplete="name" {...register('name')}  placeholder="Ayesha Khan"/></FormField>
          <FormField label="Email address" htmlFor="register-email" required error={errors.email?.message}><input id="register-email" type="email" autoComplete="email" {...register('email')}  placeholder="you@example.com"/></FormField>
          <div className="field-row">
            <FormField label="Mobile number" htmlFor="register-phone" required error={errors.phone?.message}><input id="register-phone" type="tel" autoComplete="tel" {...register('phone')}  placeholder="0300 1234567"/></FormField>
            <FormField label="City" htmlFor="register-city" required error={errors.city?.message}>
              <select id="register-city" {...register('city')}>
                <option>Islamabad</option><option>Rawalpindi</option><option>Lahore</option><option>Karachi</option><option>Faisalabad</option><option>Multan</option><option>Peshawar</option><option>Sialkot</option><option>Gujranwala</option><option>Other city</option>
              </select>
            </FormField>
          </div>
          <div className="field-row">
            <FormField label="Password" htmlFor="register-password" required error={errors.password?.message} hint="Demo only — not stored"><input id="register-password" type="password" autoComplete="new-password" {...register('password')}  placeholder="At least 8 characters"/></FormField>
            <FormField label="Confirm password" htmlFor="register-confirm" required error={errors.confirm?.message}><input id="register-confirm" type="password" autoComplete="new-password" {...register('confirm')}  placeholder="Repeat your password"/></FormField>
          </div>
          <CheckboxField
            label="I understand this is a demonstration account."
            description="No password is stored. Demo data lives in this browser. Signing out and back in later requires the demo customer credentials."
            checked={terms}
            onChange={(value) => { setTerms(value); setValue('terms', value, { shouldValidate: true }); }}
          />
          {errors.terms && <p className="field__error" role="alert">{errors.terms.message}</p>}
          {error && <p className="field__error" role="alert">{error}</p>}
          <button type="submit" className="btn btn--solid btn--full" disabled={isSubmitting}>{isSubmitting ? 'Creating…' : 'Create demo account'} <ArrowRight size={15} /></button>
        </form>
        <p className="auth-card__switch">Already have the demo login? <Link to="/login" className="inline-link">Sign in</Link></p>
        <div className="auth-card__assurance"><ShieldCheck size={14} /> No passwords, tokens or card details are stored in localStorage.</div>
        <div className="auth-card__assurance"><Sparkles size={14} /> Images are generated for this build; content requires approval.</div>
      </div>
    </AuthShell>
  );
};
