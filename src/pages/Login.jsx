
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Smartphone, ShieldCheck } from "lucide-react";
import "./Login.css";

const Login = () => {
  const [step, setStep] = useState("mobile");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const otpRefs = useRef([]);

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setMobile(value);
    setError("");
  };

  const handleContinue = (e) => {
    e.preventDefault();

    if (mobile.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");
    setStep("otp");

    // Backend connect hone ke baad yahan OTP send API call hogi.
    setTimeout(() => otpRefs.current[0]?.focus(), 100);
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, "");

    if (!digit) {
      const updatedOtp = [...otp];
      updatedOtp[index] = "";
      setOtp(updatedOtp);
      return;
    }

    const digits = digit.slice(0, 6).split("");
    const updatedOtp = [...otp];

    digits.forEach((item, i) => {
      if (index + i < 6) {
        updatedOtp[index + i] = item;
      }
    });

    setOtp(updatedOtp);
    setError("");

    const nextIndex = Math.min(index + digits.length, 5);
    otpRefs.current[nextIndex]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      setError("Please enter all 6 digits of OTP.");
      return;
    }

    // Backend OTP verification API yahan connect hogi.
    setError("OTP verification API abhi connect nahi hui hai.");
  };

  const handleChangeNumber = () => {
    setStep("mobile");
    setOtp(["", "", "", "", "", ""]);
    setError("");
  };

  return (
    <main className="namo-login-page">
      <div className="namo-login-overlay"></div>

      <div className="namo-login-wrapper">
        {/* Image Section */}
        <div className="namo-login-image">
          <img
            src="https://res.cloudinary.com/p57nf4xa/image/upload/v1798218915/Scandinavian_Kids_Room_with_House_Bed_1.png"
            alt="Scandinavian kids room with wooden house bed"
          />

          <div className="namo-image-content">
            <span>WELCOME TO NAMONEST</span>
            <h2>Make Your Home Beautiful, Naturally.</h2>
            <p>
              Thoughtfully curated pieces to make your home
              more beautiful, warm and welcoming.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="namo-login-form-section">
          <div className="namo-login-form-inner">
            <Link to="/" className="namo-login-brand">
              <span className="namo-brand-mark">N</span>
              <span>NAMONEST</span>
            </Link>

            {step === "mobile" ? (
              <>
                <div className="namo-form-heading">
                  <span className="namo-welcome-text">Welcome to NamoNest</span>
                  <h1>Sign Up to view your profile</h1>
                  <p>
                    Enter your mobile number to continue to your account.
                  </p>
                </div>

                <form onSubmit={handleContinue}>
                  <label className="namo-input-label">
                    Mobile Number
                  </label>

                  <div className="namo-mobile-input">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+971">🇦🇪 +971</option>
                    </select>

                    <span className="namo-input-divider"></span>

                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="Enter mobile number"
                      value={mobile}
                      onChange={handleMobileChange}
                      maxLength={10}
                      aria-label="Mobile number"
                    />

                    <Smartphone className="namo-mobile-icon" size={19} />
                  </div>

                  {error && <p className="namo-form-error">{error}</p>}

                  <button type="submit" className="namo-continue-btn">
                    <span>Continue</span>
                    <ArrowRight size={18} />
                  </button>
                </form>

                <div className="namo-login-divider">
                  <span></span>
                  <small>OR</small>
                  <span></span>
                </div>

                <p className="namo-account-note">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                    }}
                  >
                    Login
                  </button>
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="namo-back-step"
                  onClick={handleChangeNumber}
                >
                  <ArrowLeft size={17} />
                  Change mobile number
                </button>

                <div className="namo-form-heading namo-otp-heading">
                  <span className="namo-welcome-text">One more step</span>
                  <h1>Verify your number</h1>
                  <p>
                    Enter the 6-digit OTP sent to{" "}
                    <strong>{countryCode} {mobile}</strong>.
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp}>
                  <label className="namo-input-label">
                    Enter OTP
                  </label>

                  <div className="namo-otp-inputs">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(element) => {
                          otpRefs.current[index] = element;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        value={digit}
                        onChange={(e) =>
                          handleOtpChange(index, e.target.value)
                        }
                        onKeyDown={(e) =>
                          handleOtpKeyDown(index, e)
                        }
                        aria-label={`OTP digit ${index + 1}`}
                      />
                    ))}
                  </div>

                  {error && <p className="namo-form-error">{error}</p>}

                  <button type="submit" className="namo-continue-btn">
                    <span>Submit</span>
                    <ArrowRight size={18} />
                  </button>
                </form>

                <div className="namo-otp-security">
                  <ShieldCheck size={17} />
                  <span>Your number is safe with NamoNest.</span>
                </div>
              </>
            )}

            <div className="namo-form-bottom">
              <Link to="/" className="namo-home-link">
                <ArrowLeft size={15} />
                Back to Home
              </Link>

              <p>
                By continuing, you agree to NamoNest’s{" "}
                <a
                  href="https://www.meesho.com/legal/terms-conditions"
                  target="_blank"
                  rel="noreferrer"
                >
                  Terms &amp; Conditions
                </a>{" "}
                and{" "}
                <a
                  href="https://www.meesho.com/legal/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
