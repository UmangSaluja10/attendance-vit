// // src/components/auth/AuthPage.jsx
// import { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// function Field({ label, type = "text", value, onChange, placeholder, error, icon }) {
//   const [show, setShow] = useState(false);
//   const isPassword = type === "password";
//   return (
//     <div className="space-y-1.5">
//       <label className="block text-xs font-medium text-slate-400 tracking-wide uppercase">
//         {label}
//       </label>
//       <div className="relative">
//         {icon && (
//           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">{icon}</span>
//         )}
//         <input
//           type={isPassword && show ? "text" : type}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           className={`
//             w-full bg-slate-800/60 border rounded-xl px-4 py-3 text-asm text-white
//             placeholder-slate-600 outline-none transition-all duration-200
//             ${icon ? "pl-10" : ""}
//             ${error
//               ? "border-red-500/60 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
//               : "border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//             }
//           `}
//         />
//         {isPassword && (
//           <button type="button" onClick={() => setShow(!show)}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
//             {show ? (
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
//                 <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" strokeLinecap="round" />
//                 <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" strokeLinecap="round" />
//                 <path d="M1 1l22 22" strokeLinecap="round" />
//               </svg>
//             ) : (
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
//                 <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                 <circle cx="12" cy="12" r="3" />
//               </svg>
//             )}
//           </button>
//         )}
//       </div>
//       {error && <p className="text-xs text-red-400">{error}</p>}
//     </div>
//   );
// }

// const GoogleIcon = () => (
//   <svg viewBox="0 0 24 24" className="w-4 h-4">
//     <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
//     <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
//     <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
//     <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
//   </svg>
// );

// export default function AuthPage() {
//   const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
//   const navigate  = useNavigate();
//   const location  = useLocation();
//   const from      = location.state?.from?.pathname || "/";

//   const [mode, setMode]             = useState("login");
//   const [form, setForm]             = useState({ name: "", email: "", password: "", confirm: "" });
//   const [errors, setErrors]         = useState({});
//   const [globalError, setGlobalError] = useState("");
//   const [loading, setLoading]       = useState(false);
//   const [resetSent, setResetSent]   = useState(false);

//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   const validate = () => {
//     const e = {};
//     if (mode === "signup" && !form.name.trim()) e.name = "Name is required";
//     if (!form.email) e.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
//     if (mode !== "reset") {
//       if (!form.password) e.password = "Password is required";
//       else if (form.password.length < 6) e.password = "Minimum 6 characters";
//     }
//     if (mode === "signup" && form.password !== form.confirm)
//       e.confirm = "Passwords don't match";
//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const friendly = (code) => ({
//     "auth/user-not-found":        "No account found with this email.",
//     "auth/wrong-password":        "Incorrect password.",
//     "auth/invalid-credential":    "Incorrect email or password.",
//     "auth/email-already-in-use":  "This email is already registered.",
//     "auth/invalid-email":         "Invalid email address.",
//     "auth/too-many-requests":     "Too many attempts. Try again later.",
//     "auth/popup-closed-by-user":  "Google sign-in was cancelled.",
//   }[code] || "Something went wrong. Please try again.");

//   const handleSubmit = async () => {
//     setGlobalError("");
//     if (!validate()) return;
//     setLoading(true);
//     try {
//       if (mode === "login")        { await signIn(form.email, form.password); navigate(from, { replace: true }); }
//       else if (mode === "signup")  { await signUp(form.email, form.password, form.name.trim()); navigate(from, { replace: true }); }
//       else                         { await resetPassword(form.email); setResetSent(true); }
//     } catch (err) {
//       setGlobalError(friendly(err.code));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogle = async () => {
//     setGlobalError("");
//     setLoading(true);
//     try { await signInWithGoogle(); navigate(from, { replace: true }); }
//     catch (err) { setGlobalError(friendly(err.code)); }
//     finally { setLoading(false); }
//   };

//   const switchMode = (m) => { setMode(m); setErrors({}); setGlobalError(""); setResetSent(false); };

//   const iconEmail = (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
//       <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z"/><polyline points="22,6 12,13 2,6"/>
//     </svg>
//   );
//   const iconLock = (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
//       <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round"/>
//     </svg>
//   );
//   const iconUser = (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
//       <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
//     </svg>
//   );

//   return (
//     <div className="min-h-screen bg-slate-950 flex">

//       {/* ── Left branding panel ──────────────────────────────── */}
//       <div className="hidden lg:flex flex-col justify-between w-[46%] p-12 relative overflow-hidden bg-slate-900">
//         {/* Grid texture */}
//         <div className="absolute inset-0 opacity-[0.03]"
//           style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
//         {/* Glow */}
//         <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

//         {/* Logo */}
//         <div className="relative flex items-center gap-3">
//           <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
//             <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-5 h-5">
//               <circle cx="12" cy="8" r="3.5"/>
//               <path d="M5 21c0-3.866 3.134-7 7-7s7 3.134 7 7" strokeLinecap="round"/>
//               <circle cx="19" cy="5" r="2" fill="white" stroke="none"/>
//             </svg>
//           </div>
//           <span className="text-white font-semibold text-lg tracking-tight">AttendanceAI</span>
//         </div>

//         {/* Hero text */}
//         <div className="relative space-y-6">
//           <div className="space-y-3">
//             <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1">
//               <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"/>
//               <span className="text-xs text-indigo-300 font-medium">AI-Powered Face Recognition</span>
//             </div>
//             <h2 className="text-4xl font-bold text-white leading-tight">
//               Smart attendance,<br/>
//               <span className="text-indigo-400">zero effort.</span>
//             </h2>
//             <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
//               AdaFace ViT embeddings · ByteTrack identity tracking · FAISS similarity search — packaged in one notebook-driven pipeline.
//             </p>
//           </div>

//           {/* Feature chips */}
//           <div className="flex flex-wrap gap-2">
//             {["SCRFD Detection","AdaFace ViT","ByteTrack","FAISS Search","Firebase Auth","Realtime DB"].map(f => (
//               <span key={f} className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-full">{f}</span>
//             ))}
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-4 pt-2">
//             {[{ val:"99%+", label:"Accuracy"},{ val:"<1s", label:"Per frame"},{ val:"Free", label:"Firebase plan"}].map(s => (
//               <div key={s.label} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-center">
//                 <p className="text-lg font-bold text-white">{s.val}</p>
//                 <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         <p className="relative text-xs text-slate-600">© 2025 AttendanceAI · Firebase Spark Plan (Free)</p>
//       </div>

//       {/* ── Right auth panel ─────────────────────────────────── */}
//       <div className="flex-1 flex items-center justify-center p-6">
//         <div className="w-full max-w-sm space-y-6">

//           {/* Mobile logo */}
//           <div className="lg:hidden flex items-center gap-2 justify-center">
//             <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
//               <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-4 h-4">
//                 <circle cx="12" cy="8" r="3.5"/><path d="M5 21c0-3.866 3.134-7 7-7s7 3.134 7 7" strokeLinecap="round"/>
//               </svg>
//             </div>
//             <span className="text-white font-semibold">AttendanceAI</span>
//           </div>

//           {/* Card */}
//           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl shadow-black/40">
//             <div className="mb-6">
//               <h1 className="text-xl font-bold text-white">
//                 {mode === "login" ? "Welcome back" : mode === "signup" ? "Create account" : "Reset password"}
//               </h1>
//               <p className="text-sm text-slate-500 mt-1">
//                 {mode === "login"   ? "Sign in to your workspace"
//                 : mode === "signup" ? "Get started — it's free"
//                 :                    "We'll email you a reset link"}
//               </p>
//             </div>

//             {/* Reset sent state */}
//             {resetSent ? (
//               <div className="space-y-4">
//                 <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-5 text-center space-y-2">
//                   <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
//                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 text-green-400">
//                       <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0l-8-5-8 5" strokeLinecap="round" strokeLinejoin="round"/>
//                     </svg>
//                   </div>
//                   <p className="text-sm font-medium text-green-300">Check your inbox</p>
//                   <p className="text-xs text-slate-400">Reset link sent to <span className="text-white">{form.email}</span></p>
//                 </div>
//                 <button onClick={() => switchMode("login")} className="w-full text-sm text-indigo-400 hover:text-indigo-300 transition-colors text-center py-1">
//                   ← Back to sign in
//                 </button>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 {/* Global error */}
//                 {globalError && (
//                   <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 flex items-start gap-2">
//                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5">
//                       <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01" strokeLinecap="round"/>
//                     </svg>
//                     <p className="text-xs text-red-300">{globalError}</p>
//                   </div>
//                 )}

//                 {mode === "signup" && (
//                   <Field label="Full Name" value={form.name} onChange={set("name")} placeholder="e.g. Dr. Arjun Sharma" error={errors.name} icon={iconUser}/>
//                 )}
//                 <Field label="Email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" error={errors.email} icon={iconEmail}/>
//                 {mode !== "reset" && (
//                   <Field label="Password" type="password" value={form.password} onChange={set("password")} placeholder="••••••••" error={errors.password} icon={iconLock}/>
//                 )}
//                 {mode === "signup" && (
//                   <Field label="Confirm Password" type="password" value={form.confirm} onChange={set("confirm")} placeholder="••••••••" error={errors.confirm} icon={iconLock}/>
//                 )}

//                 {mode === "login" && (
//                   <div className="text-right -mt-1">
//                     <button onClick={() => switchMode("reset")} className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">
//                       Forgot password?
//                     </button>
//                   </div>
//                 )}

//                 {/* Primary button */}
//                 <button
//                   onClick={handleSubmit}
//                   disabled={loading}
//                   className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-sm py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-[0.98]"
//                 >
//                   {loading && <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>}
//                   {mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
//                 </button>

//                 {/* Divider + Google */}
//                 {mode !== "reset" && (
//                   <>
//                     <div className="relative">
//                       <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"/></div>
//                       <div className="relative flex justify-center"><span className="bg-slate-900 px-3 text-xs text-slate-600">or continue with</span></div>
//                     </div>
//                     <button
//                       onClick={handleGoogle}
//                       disabled={loading}
//                       className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-sm py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-[0.98]"
//                     >
//                       <GoogleIcon/>
//                       Continue with Google
//                     </button>
//                   </>
//                 )}

//                 {/* Mode switch */}
//                 <p className="text-center text-xs text-slate-500 pt-1">
//                   {mode === "login" ? (
//                     <>Don't have an account?{" "}
//                       <button onClick={() => switchMode("signup")} className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Sign up</button>
//                     </>
//                   ) : (
//                     <>Already have an account?{" "}
//                       <button onClick={() => switchMode("login")} className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Sign in</button>
//                     </>
//                   )}
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// src/components/auth/AuthPage.jsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// 🔥 ADD THESE (IMPORTANT FIX)
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../../firebase/config";

function Field({ label, type = "text", value, onChange, placeholder, error, icon }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-400 uppercase">
        {label}
      </label>

      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>}

        <input
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-slate-800/60 border rounded-xl px-4 py-3 text-white
          ${icon ? "pl-10" : ""}
          ${error ? "border-red-500" : "border-slate-700"}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4">
    <path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2.1H12v4h6c-.3 1.2-1.1 2.2-2.2 2.9v2.4h3.5c2-1.9 3.2-4.7 3.2-7.2z"/>
  </svg>
);

export default function AuthPage() {
  const { signIn, signUp, resetPassword } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [globalError, setGlobalError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  // 🔥 FIXED GOOGLE LOGIN (SAFE)
  const handleGoogle = async () => {
    setLoading(true);
    setGlobalError("");

    try {
      const provider = new GoogleAuthProvider(); // 🔥 FIX HERE
      await signInWithPopup(auth, provider);
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      setGlobalError(err.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setGlobalError("");

    try {
      if (mode === "login") {
        await signIn(form.email, form.password);
      } else if (mode === "signup") {
        await signUp(form.email, form.password, form.name);
      } else {
        await resetPassword(form.email);
      }

      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      setGlobalError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-800">

        <h1 className="text-white text-xl font-bold mb-4">
          {mode === "login" ? "Login" : mode === "signup" ? "Signup" : "Reset Password"}
        </h1>

        {globalError && (
          <p className="text-red-400 text-sm mb-3">{globalError}</p>
        )}

        {mode === "signup" && (
          <Field
            label="Name"
            value={form.name}
            onChange={set("name")}
            placeholder="Enter name"
          />
        )}

        <Field
          label="Email"
          value={form.email}
          onChange={set("email")}
          placeholder="Enter email"
        />

        {mode !== "reset" && (
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={set("password")}
            placeholder="Enter password"
          />
        )}

        {mode === "signup" && (
          <Field
            label="Confirm Password"
            type="password"
            value={form.confirm}
            onChange={set("confirm")}
            placeholder="Confirm password"
          />
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg"
        >
          {loading ? "Loading..." : "Continue"}
        </button>

        {/* 🔥 GOOGLE LOGIN FIXED */}
        {mode !== "reset" && (
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full mt-3 bg-white text-black py-2 rounded-lg flex items-center justify-center gap-2"
          >
            <GoogleIcon />
            Continue with Google
          </button>
        )}

        <p className="text-sm text-gray-400 mt-4 text-center">
          {mode === "login" ? (
            <>
              No account?{" "}
              <button onClick={() => setMode("signup")} className="text-indigo-400">
                Signup
              </button>
            </>
          ) : (
            <>
              Already have account?{" "}
              <button onClick={() => setMode("login")} className="text-indigo-400">
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}