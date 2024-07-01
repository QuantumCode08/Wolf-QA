const nationalities = [
  "Afghan",
  "Albanian",
  "Algerian",
  "Argentinean",
  "Australian",
  "Austrian",
  "Bangladeshi",
  "Belgian",
  "Bolivian",
  "Brazilian",
  "Bulgarian",
  "Cambodian",
  "Cameroonian",
  "Canadian",
  "Chilean",
  "Chinese",
  "Colombian",
  "Costa Rican",
  "Croatian",
  "Cuban",
  "Czech",
  "Danish",
  "Dominican",
  "Dutch",
  "Ecuadorian",
  "Egyptian",
  "English",
  "Estonian",
  "Finnish",
  "French",
  "German",
  "Greek",
  "Guatemalan",
  "Haitian",
  "Honduran",
  "Hungarian",
  "Icelandic",
  "Indian",
  "Indonesian",
  "Iranian",
  "Iraqi",
  "Irish",
  "Israeli",
  "Italian",
  "Jamaican",
  "Japanese",
  "Jordanian",
  "Kenyan",
  "Korean",
  "Kuwaiti",
  "Lebanese",
];

export default function NationalitySelect() {
  return (
    <select
      name="nationality"
      className="focus:shadow-outline mb-3 rounded border border-gray-300 px-3 py-1 text-gray-700 shadow focus:outline-none"
    >
      {nationalities.map((nationality) => (
        <option key={nationality} value={nationality}>
          {nationality}
        </option>
      ))}
    </select>
  );
}
