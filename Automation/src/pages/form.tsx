import { useNavigate } from "react-router-dom";
import { HelperComponent } from "../components/help";
import NationalitySelect from "../components/NationalitySelect";

export default function FormRoute() {
  const textFields = ["Full Name", "Address"];

  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate('/dragAndDrop');
  };

  return (
    <>
      {HelperComponent(
        <>
          <p>Fill the whole form with fake data and press Save.</p>
          <p>Can you not use the same data every time the test runs? 😉</p>
        </>,
      )}
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-mindera font-semibold">
        <div>
          <form
            className="flex w-full max-w-xs flex-col rounded-lg bg-white px-8 py-5 shadow-lg"
            method="post"
            onSubmit={handleSubmit}
          >
            {textFields.map((field) => (
              <>
                <label className="py-2 font-bold text-gray-700">{field}</label>
                <input
                  className="focus:shadow-outline mb-3 rounded border border-gray-300 px-3 py-1 text-gray-700 shadow focus:outline-none"
                  name={field.toLocaleLowerCase().replace(" ", "-")}
                  type="text"
                  placeholder={field}
                />
              </>
            ))}
            <label className="py-2 font-bold text-gray-700">Birth Date</label>
            <input
              type="date"
              name="birthday"
              className="focus:shadow-outline mb-3 rounded border border-gray-300 px-3 py-1 text-gray-700 shadow focus:outline-none"
            />
            <label className="py-2 font-bold text-gray-700">Nationality</label>
            <NationalitySelect />

            <label className="py-2 font-bold text-gray-700">
              Profile Image
            </label>
            <input
              type="file"
              name="avatar"
              className="focus:shadow-outline mb-3 rounded border border-gray-300 px-3 py-1 text-gray-700 shadow focus:outline-none"
            />
            <button type="submit" className="my-2 primary-button-yellow">
              Save
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
