"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/lib/LanguageContext";

const T = {
  bn: {
    title: "যোগ দিন",
    subtitle: "নতুন অ্যাকাউন্ট তৈরি করুন",
    fullName: "পুরো নাম",
    fullNamePh: "আপনার পুরো নাম",
    email: "ইমেইল",
    emailPh: "example@email.com",
    dob: "জন্মতারিখ",
    district: "জেলা",
    districtPh: "যেমন: ঢাকা",
    phone: "ফোন নম্বর",
    phonePh: "017XXXXXXXX",
    password: "পাসওয়ার্ড",
    passwordPh: "কমপক্ষে ৬ অক্ষর",
    confirm: "পাসওয়ার্ড নিশ্চিত করুন",
    confirmPh: "আবার পাসওয়ার্ড লিখুন",
    match: "পাসওয়ার্ড মিলেছে ✓",
    mismatch: "পাসওয়ার্ড মিলছে না",
    strength: "শক্তি",
    strengthLevels: ["খুব দুর্বল", "দুর্বল", "মোটামুটি", "ভালো", "শক্তিশালী", "খুব শক্তিশালী"],
    terms: "আমি শর্তাবলি ও গোপনীয়তা নীতিতে সম্মত আছি",
    submit: "নিবন্ধন করুন",
    submitting: "অপেক্ষা করুন...",
    forgot: "পাসওয়ার্ড ভুলে গেছেন?",
    haveAccount: "আগে থেকে অ্যাকাউন্ট আছে?",
    login: "লগইন করুন",
    showPw: "পাসওয়ার্ড দেখুন বা লুকান",
    errEmpty: "সব ঘর পূরণ করুন।",
    errEmail: "সঠিক ইমেইল ঠিকানা দিন।",
    errAge: "নিবন্ধনের জন্য কমপক্ষে ১৩ বছর বয়স লাগবে।",
    errPwLen: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    errPwMatch: "দুটি পাসওয়ার্ড মিলছে না।",
    errTerms: "শর্তাবলি ও গোপনীয়তা নীতিতে সম্মত হতে হবে।",
    errExists: "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে।",
    errGeneric: "সমস্যা হয়েছে, আবার চেষ্টা করুন।",
    success: "নিবন্ধন সফল হয়েছে। আপনার ইমেইলে একটি নিশ্চিতকরণ লিংক পাঠানো হয়েছে।",
  },
  en: {
    title: "Join Us",
    subtitle: "Create your new account",
    fullName: "Full name",
    fullNamePh: "Your full name",
    email: "Email",
    emailPh: "example@email.com",
    dob: "Date of birth",
    district: "District",
    districtPh: "e.g. Dhaka",
    phone: "Phone number",
    phonePh: "017XXXXXXXX",
    password: "Password",
    passwordPh: "At least 6 characters",
    confirm: "Confirm password",
    confirmPh: "Type your password again",
    match: "Passwords match ✓",
    mismatch: "Passwords do not match",
    strength: "Strength",
    strengthLevels: ["Very weak", "Weak", "Fair", "Good", "Strong", "Very strong"],
    terms: "I agree to the Terms and Privacy Policy",
    submit: "Sign up",
    submitting: "Please wait...",
    forgot: "Forgot password?",
    haveAccount: "Already have an account?",
    login: "Log in",
    showPw: "Show or hide password",
    errEmpty: "Please fill in all fields.",
    errEmail: "Please enter a valid email address.",
    errAge: "You must be at least 13 years old to sign up.",
    errPwLen: "Password must be at least 6 characters.",
    errPwMatch: "The two passwords do not match.",
    errTerms: "You must agree to the Terms and Privacy Policy.",
    errExists: "An account with this email already exists.",
    errGeneric: "Something went wrong, please try again.",
    success: "Sign-up successful. A confirmation link has been sent to your email.",
  },
};

// ছোট ও সমান ঘর, কম ফাঁকা জায়গা
const inputStyle: CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  fontSize: 15,
  boxSizing: "border-box",
  background: "#fff",
};

const labelStyle: CSSProperties = {
  display: "block",
  marginBottom: 3,
  fontSize: 13,
  fontWeight: 600,
  color: "#374151",
};

const toggleBtnStyle: CSSProperties = {
  position: "absolute",
  right: 10,
  top: "50%",
  transform: "translateY(-50%)",
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: 16,
  padding: 0,
};

const strengthColors = ["#ef4444", "#ef4444", "#f97316", "#eab308", "#22c55e", "#15803d"];

function getStrength(pw: string) {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function getAge(dateStr: string) {
  const birth = new Date(dateStr);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export default function SignupPage() {
  const { lang, toggleLang } = useLanguage();
  const t = T[lang];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [district, setDistrict] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const strength = getStrength(password);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !fullName.trim() ||
      !email.trim() ||
      !dob ||
      !district.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError(t.errEmpty);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.errEmail);
      return;
    }
    if (getAge(dob) < 13) {
      setError(t.errAge);
      return;
    }
    if (password.length < 6) {
      setError(t.errPwLen);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.errPwMatch);
      return;
    }
    if (!agree) {
      setError(t.errTerms);
      return;
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          date_of_birth: dob,
          district: district.trim(),
          phone: phone.trim(),
        },
      },
    });
    setLoading(false);

    if (signUpError) {
      if (signUpError.message.toLowerCase().includes("already registered")) {
        setError(t.errExists);
      } else {
        setError(t.errGeneric + " (" + signUpError.message + ")");
      }
      return;
    }

    setSuccess(t.success);
    setFullName("");
    setEmail("");
    setDob("");
    setDistrict("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setAgree(false);
  }

  return (
    <>
      <Header lang={lang} onToggleLang={toggleLang} />

      <main
        style={{
          background: "linear-gradient(to bottom, #f0fdf4, #dcfce7)",
          padding: "24px 16px",
          minHeight: "calc(100vh - 160px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 600,
            background: "white",
            borderRadius: 14,
            padding: "22px 22px 96px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <div style={{ fontSize: 28 }}>🌏</div>
            <h1 style={{ margin: "4px 0 2px", color: "#14532d", fontSize: 22 }}>{t.title}</h1>
            <p style={{ margin: 0, color: "#6b7280", fontSize: 13 }}>{t.subtitle}</p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            style={{ display: "flex", flexDirection: "column", gap: 6 }}
          >
            <div>
              <label htmlFor="fullName" style={labelStyle}>{t.fullName}</label>
              <input
                id="fullName"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t.fullNamePh}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="email" style={labelStyle}>{t.email}</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.emailPh}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="dob" style={labelStyle}>{t.dob}</label>
              <input
                id="dob"
                name="bday"
                type="date"
                autoComplete="bday"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="district" style={labelStyle}>{t.district}</label>
              <input
                id="district"
                name="district"
                type="text"
                placeholder={t.districtPh}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="phone" style={labelStyle}>{t.phone}</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.phonePh}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="password" style={labelStyle}>{t.password}</label>
              <div style={{ position: "relative" }}>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={t.passwordPh}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ ...inputStyle, paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={t.showPw}
                  style={toggleBtnStyle}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {password && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ display: "flex", gap: 3 }}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: 5,
                          borderRadius: 4,
                          background: i < strength ? strengthColors[strength] : "#e5e7eb",
                        }}
                      />
                    ))}
                  </div>
                  <p style={{ margin: "3px 0 0", fontSize: 11, color: "#4b5563" }}>
                    {t.strength}: {t.strengthLevels[strength]}
                  </p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="confirm" style={labelStyle}>{t.confirm}</label>
              <div style={{ position: "relative" }}>
                <input
                  id="confirm"
                  name="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={t.confirmPh}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{ ...inputStyle, paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={t.showPw}
                  style={toggleBtnStyle}
                >
                  {showConfirm ? "🙈" : "👁️"}
                </button>
              </div>
              {confirmPassword && confirmPassword !== password && (
                <p style={{ margin: "3px 0 0", fontSize: 11, color: "#dc2626" }}>{t.mismatch}</p>
              )}
              {confirmPassword && confirmPassword === password && (
                <p style={{ margin: "3px 0 0", fontSize: 11, color: "#15803d" }}>{t.match}</p>
              )}
            </div>

            <label style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13, color: "#374151" }}>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                style={{ width: 15, height: 15, margin: 0 }}
              />
              <span>{t.terms}</span>
            </label>

            {error && (
              <p style={{ margin: 0, padding: 9, borderRadius: 8, background: "#fef2f2", color: "#b91c1c", fontSize: 13, textAlign: "center" }}>
                {error}
              </p>
            )}
            {success && (
              <p style={{ margin: 0, padding: 9, borderRadius: 8, background: "#f0fdf4", color: "#166534", fontSize: 13, textAlign: "center" }}>
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: 11,
                borderRadius: 8,
                border: "none",
                background: "#15803d",
                color: "white",
                fontSize: 15,
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? t.submitting : t.submit}
            </button>
          </form>

          <div style={{ marginTop: 14, textAlign: "center", fontSize: 13, color: "#4b5563" }}>
            <Link href="/forgot-password" style={{ color: "#15803d" }}>
              {t.forgot}
            </Link>
            <p style={{ margin: "6px 0 0" }}>
              {t.haveAccount}{" "}
              <Link href="/login" style={{ color: "#15803d", fontWeight: 700 }}>
                {t.login}
              </Link>
            </p>
          </div>
        </div>
      </main>

      <BottomNav />
    </>
  );
}