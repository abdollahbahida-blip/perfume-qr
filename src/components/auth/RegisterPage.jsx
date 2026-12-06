import { Lock, Mail, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { MfaFlow } from "@/components/auth/MfaFlow";
import { MfaScreen } from "@/components/auth/MfaParts";
import { AuthError, AuthLink, GoogleButton, OrDivider, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { getAppParams } from "@/lib/app-params";
import { safeReturnTo } from "@/lib/authReturnTo";

// On a private app a new address becomes an access request: the proven code confirms it for the owner.
async function submitAccessRequest(confirmationToken) {
  const { appId } = getAppParams();
  if (!/^[a-f0-9]{24}$/i.test(appId)) throw new Error("Invalid app ID");
  const response = await fetch(`/api/apps/${appId}/access-requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ confirmation_token: confirmationToken }),
  });
  if (!response.ok) {
    const { detail } = await response.json().catch(() => ({}));
    throw new Error(detail || "ما قدرناش نصيفطو الطلب ديالك. عاود المحاولة.");
  }
}

const isAlreadyVerified = (err) => err?.status === 400 && /already verified/i.test(err?.message ?? "");

/**
 * The /register page: register → OTP → verifyOtp → setToken. Registration alone
 * does not sign the user in (the account is unverified), so the code step is never
 * skipped and loginViaEmailPassword is never called right after register.
 */
export function RegisterPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [step, setStep] = useState("form");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mfaChallenge, setMfaChallenge] = useState(null);
  // Kept once the code is spent, so a failed submit retries only the submit.
  const [confirmationToken, setConfirmationToken] = useState(null);

  async function register(e) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("كلمتين السر ما متطابقينش");
      return;
    }
    setBusy(true);
    try {
      await base44.auth.register({ email, password });
      setStep("otp");
    } catch (err) {
      setError(err.message || "ما قدرناش نديرو الحساب");
    } finally {
      setBusy(false);
    }
  }

  async function verify(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (confirmationToken) {
        await submitAccessRequest(confirmationToken);
        setStep("access_requested");
        setBusy(false);
        return;
      }
      const result = await base44.auth.verifyOtp({ email, otpCode });
      if (result?.mfa_required) {
        setMfaChallenge(result);
        return;
      }
      if (result?.pending_approval) {
        setConfirmationToken(result.confirmation_token);
        await submitAccessRequest(result.confirmation_token);
        setStep("access_requested");
        setBusy(false);
        return;
      }
      if (result?.access_token) base44.auth.setToken(result.access_token);
      window.location.href = returnTo;
    } catch (err) {
      // Verified server-side but the answer never arrived: the code is spent and
      // there is no token, so the only way forward is a normal sign-in.
      if (isAlreadyVerified(err)) setStep("already_verified");
      else setError(err.message || "الكود ماشي صحيح");
      setBusy(false);
    }
  }

  async function resend() {
    setError("");
    setConfirmationToken(null);
    try {
      await base44.auth.resendOtp(email);
      toast("الكود تصيفط", { description: "شوف الإيميل ديالك على الكود الجديد." });
    } catch (err) {
      if (isAlreadyVerified(err)) setStep("already_verified");
      else setError(err.message || "ما قدرناش نصيفطو الكود");
    }
  }

  // The account is verified; the second sign-in step replaces the whole page and finishes signing in.
  if (mfaChallenge) return <MfaScreen><MfaFlow challenge={mfaChallenge} returnTo={returnTo} /></MfaScreen>;

  if (step === "access_requested") {
    return (
      <AuthLayout icon={UserPlus} title="الطلب تصيفط" subtitle={`غادي نصيفطو إيميل لـ ${email} من بعد ما يوافق مولّف التطبيق.`}>
        <AuthLink to="/login" returnTo={returnTo} className="block text-center text-sm font-medium text-primary hover:underline">
          رجع للدخول
        </AuthLink>
      </AuthLayout>
    );
  }

  if (step === "already_verified") {
    return (
      <AuthLayout icon={UserPlus} title="دير الحساب ديالك" subtitle="سجّل باش تبدا">
        <p className="mb-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{email}</span> متأكد من قبل. دخل باش تكمّل.
        </p>
        <AuthLink to="/login" returnTo={returnTo} className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90">
          دخول
        </AuthLink>
      </AuthLayout>
    );
  }

  if (step === "otp") {
    return (
      <AuthLayout icon={UserPlus} title="دير الحساب ديالك" subtitle="سجّل باش تبدا">
        <form onSubmit={verify}>
          <p className="mb-4 text-sm text-muted-foreground">
            صيفطنا كود من 6 أرقام لـ <span className="font-medium text-foreground">{email}</span>.
          </p>
          <AuthError>{error}</AuthError>
          <div className="mb-6 flex justify-center">
            <InputOTP maxLength={6} value={otpCode} onChange={setOtpCode} autoFocus autoComplete="one-time-code">
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <InputOTPSlot key={i} index={i} />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>
          <SubmitButton busy={busy} busyLabel="كنتأكدو…" disabled={busy || otpCode.length < 6}>
            تأكيد
          </SubmitButton>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            ما وصلكش الكود؟{" "}
            <button type="button" onClick={resend} className="font-medium text-primary hover:underline">
              عاود صيفطو
            </button>
          </p>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout icon={UserPlus} title="دير الحساب ديالك" subtitle="سجّل باش تبدا">
      <GoogleButton returnTo={returnTo} onError={setError} />
      <OrDivider />
      <AuthError>{error}</AuthError>
      <form onSubmit={register} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="register-email">الإيميل</Label>
          <div className="relative">
            <Mail className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-email" type="email" autoComplete="email" autoFocus placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pr-10" disabled={busy} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-password">كلمة السر</Label>
          <div className="relative">
            <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-password" type="password" autoComplete="new-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pr-10" disabled={busy} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-confirm">أكد كلمة السر</Label>
          <div className="relative">
            <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-confirm" type="password" autoComplete="new-password" placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="h-12 pr-10" disabled={busy} required />
          </div>
        </div>
        <SubmitButton busy={busy} busyLabel="كنصاوبو الحساب…">
          دير الحساب
        </SubmitButton>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        عندك حساب من قبل؟{" "}
        <AuthLink to="/login" returnTo={returnTo}>
          دخول
        </AuthLink>
      </p>
    </AuthLayout>
  );
}