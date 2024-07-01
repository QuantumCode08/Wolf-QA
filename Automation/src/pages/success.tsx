import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HelperComponent } from "../components/help";
import * as cookie from 'cookie';

export default function SuccessRoute() {
  const [parsedCookies, setParsedCookies] = useState<{ email?: string; password?: string }>({});

  useEffect(() => {
    const cookieString = document.cookie;
    const parsed = cookie.parse(cookieString);
    setParsedCookies(parsed);
  }, []);

  return (
    <>
      {HelperComponent(
        <>
          <p>
            With the data that you saved from the login form, assert that the
            information on this page is correct. Namely, the email and password.
          </p>
        </>
      )}
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-mindera-yellow bg-repeat-y font-semibold">
        <h1 className="text-9xl bg-mindera/[.8]">Hello,</h1>
        <span className="text-2xl bg-mindera">{parsedCookies["email"]}</span>
        <div id="password-container" className="flex flex-col rounded-lg bg-white px-8 py-5 shadow-lg">
          <h2 className="text-xl">
            Your password is: {parsedCookies["password"]}
          </h2>
        </div>
        <div>
          <Link
            to="/form"
            className="bg-mindera underline hover:text-yellow-600"
          >
            Next page
          </Link>
        </div>
      </div>
    </>
  );
}
