import { useState } from 'react';
import { getAuthData, registerUser, saveAuthData } from '../api/client';

const initialFormState = {
  email: '',
  name: '',
  mobileNo: '',
  githubUsername: '',
  rollNo: '',
  accessCode: '',
};

function cleanGithubUsername(value) {
  const trimmed = value.trim();

  try {
    const url = new URL(trimmed);
    const username = url.pathname.split('/').filter(Boolean)[0];
    return username || trimmed;
  } catch {
    return trimmed.replace(/^@/, '');
  }
}

function Register() {
  const [form, setForm] = useState(initialFormState);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedCredentials, setSavedCredentials] = useState(() => getAuthData());

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === 'githubUsername' ? cleanGithubUsername(value) : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const payload = {
        email: form.email.trim(),
        name: form.name.trim(),
        mobileNo: form.mobileNo.trim(),
        githubUsername: cleanGithubUsername(form.githubUsername),
        rollNo: form.rollNo.trim(),
        accessCode: form.accessCode.trim(),
      };
      const response = await registerUser(payload);
      saveAuthData(response);
      setSavedCredentials(response);
      setMessage('Registration successful. Saved client credentials locally.');
      setForm(initialFormState);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page">
      <div className="page-hero register-hero">
        <div>
          <p className="eyebrow">Evaluation API</p>
          <h1>Registration</h1>
          <p>Submit your college email, GitHub username, roll number, and email access code to receive credentials.</p>
        </div>
        <div className="api-chip">
          POST /evaluation-service/register
        </div>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        {[
          { label: 'College Email', name: 'email', type: 'email' },
          { label: 'Name', name: 'name', type: 'text' },
          { label: 'Mobile Number', name: 'mobileNo', type: 'tel' },
          { label: 'GitHub Username', name: 'githubUsername', type: 'text', placeholder: 'Bhuvneshvashishth001' },
          { label: 'Roll Number', name: 'rollNo', type: 'text' },
          { label: 'Access Code', name: 'accessCode', type: 'text' },
        ].map((field) => (
          <label key={field.name}>
            <span>{field.label}</span>
            <input
              name={field.name}
              type={field.type}
              value={form[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder || ''}
              required
            />
          </label>
        ))}

        <button className="primary-action" type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      {message && <div className="state-card success">{message}</div>}
      {error && <div className="state-card error">{error}</div>}

      <section className="credentials-panel">
        <div>
          <p className="eyebrow">Local Saved Response</p>
          <h2>Saved Credentials</h2>
          <p>
            If you registered from this browser earlier, the saved client details appear here.
          </p>
        </div>

        {savedCredentials ? (
          <pre>{JSON.stringify(savedCredentials, null, 2)}</pre>
        ) : (
          <div className="state-card">
            No saved credentials found in this browser. If the API says email already exists, use the
            client ID and secret from your first registration response.
          </div>
        )}
      </section>
    </section>
  );
}

export default Register;
