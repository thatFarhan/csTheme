import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Login is a preview for now. Account sign-in will be available when authentication is connected.');
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-145px)] max-w-[1240px] grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_420px] lg:gap-24">
      <section className="hidden lg:block">
        <h1 className="max-w-[550px] font-display text-[61px] font-semibold leading-[1.03] tracking-[-3px]">Make your<br />timer feel <span className="text-moss">like yours.</span></h1>
        <p className="mt-5 max-w-[430px] text-[14px] leading-7 text-[#77786f]">Save the palettes you love and keep all your favorite csTimer looks in one place.</p>
        <div className="mt-10 flex max-w-[390px] items-center gap-3 rounded-[16px] border border-[#e9e7e0] bg-white p-3"><div className="flex h-12 flex-1 overflow-hidden rounded-lg" aria-hidden="true"><i className="flex-1 bg-[#d8edbf]" /><i className="flex-1 bg-[#f9c6c6]" /><i className="flex-1 bg-[#f0de8b]" /><i className="flex-1 bg-[#82989a]" /><i className="flex-1 bg-[#343d35]" /></div><span className="pr-2 text-[11px] font-medium text-[#77786f]">Because the default is boring.</span></div>
      </section>
      <section className="mx-auto w-full max-w-[420px]">
        <div className="mb-8 lg:hidden"><div className="mb-3 text-[10px] font-bold uppercase tracking-[.17em] text-moss">Welcome to csTheme</div><h1 className="font-display text-[37px] font-semibold leading-tight tracking-[-1.8px]">Your themes,<br />all in one place.</h1></div>
        <div className="rounded-[22px] border border-[#e9e7e0] bg-white p-7 shadow-[0_16px_48px_-38px_rgba(23,25,21,.24)] sm:p-9">
          <div className="mb-7"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-moss">Good to see you</p><h2 className="mt-2 font-display text-[25px] font-semibold tracking-[-.8px]">Log in to csTheme</h2><p className="mt-1.5 text-[12px] text-[#85867d]">Pick up right where your favorite themes are.</p></div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block"><span className="mb-1.5 block text-[11px] font-semibold">Email address</span><input autoComplete="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@example.com" className="h-11 w-full rounded-[9px] border border-[#e5e4dd] bg-[#fcfbf9] px-3.5 text-[12px] outline-none transition placeholder:text-[#b0b0a8] focus:border-moss focus:ring-2 focus:ring-moss/10" /></label>
            <label className="block"><span className="mb-1.5 block text-[11px] font-semibold">Password</span><span className="relative block"><input autoComplete="current-password" name="password" type={passwordVisible ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} placeholder="At least 6 characters" className="h-11 w-full rounded-[9px] border border-[#e5e4dd] bg-[#fcfbf9] px-3.5 pr-12 text-[12px] outline-none transition placeholder:text-[#b0b0a8] focus:border-moss focus:ring-2 focus:ring-moss/10" /><button type="button" onClick={() => setPasswordVisible((visible) => !visible)} className="absolute inset-y-0 right-2 grid w-9 place-items-center rounded-md text-[#77786f] transition hover:bg-[#f0efe9] hover:text-ink" aria-label={passwordVisible ? 'Hide password' : 'Show password'} title={passwordVisible ? 'Hide password' : 'Show password'}>
              {passwordVisible ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.22A10.72 10.72 0 0 0 2.25 12s3.5 6.75 9.75 6.75c1.66 0 3.18-.42 4.48-1.08M6.23 6.23A10.7 10.7 0 0 1 12 5.25c6.25 0 9.75 6.75 9.75 6.75a11.5 11.5 0 0 1-2.16 2.89M9.88 9.88a3 3 0 0 0 4.24 4.24M3 3l18 18" /></svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.5-6.75 9.75-6.75S21.75 12 21.75 12 18.25 18.75 12 18.75 2.25 12 2.25 12Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 12a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>
              )}
            </button></span></label>
            {message && <div role="status" className="rounded-lg bg-[#f3f1e9] px-3 py-2 text-[11px] leading-5 text-[#65674f]">{message}</div>}
            <button type="submit" className="flex h-11 w-full items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white transition hover:bg-[#394038]">Log in</button>
          </form>
          <div className="my-5 flex items-center gap-3 text-[10px] text-[#a0a097]"><span className="h-px flex-1 bg-[#ecebe6]" />or<span className="h-px flex-1 bg-[#ecebe6]" /></div>
          <p className="text-center text-[11px] text-[#77786f]">New to csTheme? <button type="button" onClick={() => setMessage('Account creation will be available when authentication is connected.')} className="font-semibold text-ink underline decoration-[#c9cbbd] underline-offset-4 hover:text-moss">Create an account</button></p>
        </div>
      </section>
    </main>
  );
}
