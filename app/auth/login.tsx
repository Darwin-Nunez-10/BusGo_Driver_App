import { useRef, useState } from "react";

const RECAPTCHA_SITE_KEY = process.env.VITE_RECAPTCHA_SITE_KEY ?? "";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const recaptchaRef = useRef<any>(null);

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      //Execute reCAPTCHA to get token, this will trigger onRecaptchaVerify
      recaptchaRef.current.refreshToken();
    } catch (err: any) {
      setLoading(false);
    }
  };
}
