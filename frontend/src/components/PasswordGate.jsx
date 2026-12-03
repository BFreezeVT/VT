// Password gate for veracitytechmn.com.
//
// This site is hidden from the public while development continues, so it does
// not compete with the current site (veracitytech.com). Leadership asked that
// the new site be turned off for now. This gate is a deterrent, not bank-grade
// security: the password lives in this frontend file because Vercel env var
// access is blocked, so anyone who reads the shipped JavaScript bundle can
// find it. It keeps casual visitors and search engines out, which is the goal.
//
// To remove the gate when the site goes public again: delete this file and
// revert the PasswordGate wrapper in src/App.js. That is a single PR.
//
// The gate renders before any page content. The prerendered snapshots show
// this prompt, not the page content, so search engines cannot index the site.
// Access is stored in sessionStorage, so a visitor who enters the password is
// not asked again during that browser session.

import { useState } from "react";

// The gate password. Keep this out of any public copy. Change it here and
// redeploy if it ever needs rotating.
const GATE_PASSWORD = "PtwLpW93&rVft%YE";
const ACCESS_KEY = "vt-gate-access";

function hasAccess() {
  try {
    return sessionStorage.getItem(ACCESS_KEY) === "granted";
  } catch (e) {
    return false;
  }
}

export default function PasswordGate({ children }) {
  const [granted, setGranted] = useState(hasAccess);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (granted) {
    return children;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (password === GATE_PASSWORD) {
      try {
        sessionStorage.setItem(ACCESS_KEY, "granted");
      } catch (e) {
        // sessionStorage unavailable (private mode). Still grant access for
        // this page load; the visitor will be asked again on the next load.
      }
      setGranted(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
      setPassword("");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a1f33",
        padding: "24px",
        fontFamily: "'IBM Plex Sans', 'Outfit', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#12293d",
          border: "1px solid #1e3a52",
          borderRadius: "8px",
          padding: "40px 32px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#0077b3",
            marginBottom: "16px",
          }}
        >
          Veracity Technologies
        </div>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#ffffff",
            margin: "0 0 12px",
            lineHeight: 1.3,
          }}
        >
          This site is private
        </h1>
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.6,
            color: "#b8c9d9",
            margin: "0 0 24px",
          }}
        >
          Veracity Technologies is currently updating this website. Please
          enter the password to continue.
        </p>
        <form onSubmit={handleSubmit}>
          <label
            htmlFor="gate-password"
            style={{
              display: "block",
              textAlign: "left",
              fontSize: "13px",
              fontWeight: 600,
              color: "#b8c9d9",
              marginBottom: "6px",
            }}
          >
            Password
          </label>
          <input
            id="gate-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="off"
            autoFocus
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "12px 14px",
              fontSize: "15px",
              color: "#ffffff",
              backgroundColor: "#0a1f33",
              border: "1px solid #2a4a63",
              borderRadius: "6px",
              outline: "none",
              marginBottom: "12px",
            }}
          />
          {error ? (
            <p
              role="alert"
              style={{
                fontSize: "14px",
                color: "#ff6b6b",
                margin: "0 0 12px",
                textAlign: "left",
              }}
            >
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px 14px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#ffffff",
              backgroundColor: "#0077b3",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Continue
          </button>
        </form>
        <p
          style={{
            fontSize: "13px",
            color: "#7a93a8",
            margin: "20px 0 0",
          }}
        >
          Minnetonka, Minnesota
        </p>
      </div>
    </div>
  );
}
