"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UserManager({ users }: { users: any[] }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [credentials, setCredentials] = useState<{ email: string; password: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  function clearAlerts() {
    setMsg("");
    setErr("");
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    clearAlerts();
    setCredentials(null);
    setBusy(true);

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name: name }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErr(data.error || "Unable to create account.");
        return;
      }

      setMsg(data.message || "Account created successfully.");
      setCredentials({
        email: data.user.email,
        password: data.temporary_password,
      });
      setEmail("");
      setName("");
    } catch (error) {
      console.error(error);
      setErr("Unable to reach the account service.");
    } finally {
      setBusy(false);
    }
  }

  async function action(id: string, actionName: string) {
    clearAlerts();
    setCredentials(null);
    setBusy(true);

    try {
      const response = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: actionName }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErr(data.error || "Action failed.");
        return;
      }

      setMsg(data.message || "Updated successfully.");

      if (actionName === "reset" && data.temporary_password) {
        setCredentials({
          email: data.email || "",
          password: data.temporary_password,
        });
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      setErr("Unable to complete the requested action.");
    } finally {
      setBusy(false);
    }
  }

  async function copyCredentials() {
    if (!credentials) return;

    await navigator.clipboard.writeText(
      `Email: ${credentials.email}\nTemporary password: ${credentials.password}`
    );

    setMsg("Credentials copied to your clipboard.");
  }

  return (
    <>
      <section className="panel">
        <div className="panel-head">
          <div>
            <span className="eyebrow">Create member</span>
            <h2>New account</h2>
          </div>
        </div>

        <form className="form-grid" onSubmit={create}>
          <label>
            Full name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Member full name"
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="member@example.com"
              required
            />
          </label>

          <button className="button primary" disabled={busy}>
            {busy ? "Creating..." : "Create account"}
          </button>
        </form>

        <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.6, marginTop: 14 }}>
          A random temporary password is generated automatically. Copy it once and provide it to the member securely. No email service is required.
        </p>

        {msg && <div className="success-box" style={{ marginTop: 14 }}>{msg}</div>}
        {err && <div className="error-box" style={{ marginTop: 14 }}>{err}</div>}

        {credentials && (
          <div className="credential-box" style={{ marginTop: 16 }}>
            <div>
              <span className="eyebrow">Temporary credentials</span>
              <h3 style={{ margin: "6px 0 14px", color: "var(--navy)" }}>Give these credentials to the member</h3>
            </div>

            <div className="credential-row">
              <span>Email</span>
              <strong>{credentials.email}</strong>
            </div>

            <div className="credential-row">
              <span>Temporary password</span>
              <strong>{credentials.password}</strong>
            </div>

            <button type="button" className="button ghost" onClick={copyCredentials}>
              Copy credentials
            </button>
          </div>
        )}
      </section>

      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Status</th>
                <th>Created</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <b>{user.full_name || "Member"}</b>
                    <br />
                    <span>{user.email}</span>
                  </td>
                  <td>
                    <span className={`status ${user.status}`}>{user.status}</span>
                  </td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      {user.status === "active" ? (
                        <button disabled={busy} onClick={() => action(user.id, "suspend")}>
                          Suspend
                        </button>
                      ) : user.status !== "removed" ? (
                        <button disabled={busy} onClick={() => action(user.id, "activate")}>
                          Activate
                        </button>
                      ) : null}

                      {user.status !== "removed" && (
                        <>
                          <button disabled={busy} onClick={() => action(user.id, "reset")}>
                            Reset password
                          </button>
                          <button disabled={busy} onClick={() => action(user.id, "remove")}>
                            Remove
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
