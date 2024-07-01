import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelperComponent } from "../components/help";

export default function LoginRoute() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepLogged, setKeepLogged] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    document.cookie = `email=${email}`;
    document.cookie = `password=${password}`;

    navigate('/success');
  };

  return (
    <>
      {HelperComponent(
        <>
          <p>
            To do: In this page you need to (1) write a fake email and password,
            (2) check the Keep me logged in checkbox and (3) click Sign In.{" "}
          </p>
          <p>Save the data, you'll need it for the next page.</p>
          <p>
            Stretch goal: Can you make this email random to avoid duplicates in
            the database?
          </p>
        </>
      )}
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-mindera-yellow bg-repeat-y font-semibold">
        <h1 className="text-9xl bg-mindera/[.8] rounded">Hello.</h1>
        <form
          className="flex w-full max-w-xs flex-col rounded-lg bg-white px-8 py-5 shadow-lg"
          onSubmit={handleSubmit}
        >
          <label className="py-2 font-bold text-gray-700">Email</label>
          <input
            className="focus:shadow-outline mb-3 rounded border border-gray-300 px-3 py-1 text-gray-700 shadow focus:outline-none"
            name="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="py-2 font-bold text-gray-700">Password</label>
          <input
            className="focus:shadow-outline mb-3 rounded border border-gray-300 px-3 py-1 text-gray-700 shadow focus:outline-none"
            name="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="my-4 flex items-center justify-between">
            <span>Keep me logged in</span>
            <input
              type="checkbox"
              className="accent-mindera"
              name="keepLogged"
              checked={keepLogged}
              onChange={(e) => setKeepLogged(e.target.checked)}
            />
          </div>
          <div className="my-4 flex items-center justify-between">
            <button
              className="primary-button-yellow"
              type="submit"
            >
              Sign In
            </button>
            <a
              className="font-bold text-mindera hover:text-yellow-600"
              href="/forgot"
            >
              Forgot Password?
            </a>
          </div>
        </form>
      </div>
    </>
  );
}
