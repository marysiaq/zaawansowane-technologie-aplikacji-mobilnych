const URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchWeather(lat, lon) {
  let response;

  try {
    response = await fetch(
      `${URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m`,
    );
  } catch {
    throw new Error('Brak połączenia z internetem.');
  }

  if (!response.ok) {
    throw new Error(`Błąd serwera pogody (${response.status}).`);
  }

  return response.json();
}
