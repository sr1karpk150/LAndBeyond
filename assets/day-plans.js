const mapsUrl = query => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
const weatherLinks = {
  la: 'https://www.accuweather.com/en/us/los-angeles/90012/10-day-weather-forecast/347625',
  anaheim: 'https://www.accuweather.com/en/us/anaheim/92805/10-day-weather-forecast/327150',
  vegas: 'https://www.accuweather.com/en/us/las-vegas/89101/10-day-weather-forecast/329506'
};
const restaurants = {
  monsoon: ['Monsoon Indian Cuisine · Palm Desert', '72221 Highway 111; dinner service is listed to 9 PM.', 'Monsoon Indian Cuisine Palm Desert CA', 'https://monsoonindianrestaurant.com/'],
  flavor: ['Flavor of India · Burbank', '161 E Orange Grove Ave; lunch and dinner daily.', 'Flavor of India Burbank CA', 'https://flavorofindia.com/store-location/burbank/'],
  weho: ['Flavor of India · West Hollywood', '7950 Sunset Blvd; lunch or dinner during the LA day.', 'Flavor of India West Hollywood CA', 'https://flavorofindia.com/contact/'],
  fitoor: ['Fitoor · Santa Monica', '1755 Ocean Ave; Indian food near the pier.', 'Fitoor Santa Monica CA', 'https://www.eatdrinkfitoor.com/santa-monica-ca'],
  urban: ['Urban Punjab · Garden Grove', '12549 Harbor Blvd; an optional detour from Disneyland before returning to Burbank.', 'Urban Punjab Garden Grove CA', 'https://theurbanpunjab.com/'],
  mintvegas: ['Mint Indian Bistro · Near the Strip', '730 E Flamingo Rd; a short drive from the central Strip.', 'Mint Indian Bistro Near The Strip Las Vegas', 'https://pages.mintbistro.com/locations/flamingo-las-vegas/'],
  taj: ['Taj Palace · Las Vegas Strip', '115 E Tropicana Ave, inside OYO Hotel & Casino; confirm service hours.', 'Taj Palace OYO Las Vegas', 'https://tajpalacevegas.com/'],
  city: ['City of Spice · Phoenix', '2945 E Bell Rd; Sunday dinner after the drive.', 'City of Spice Phoenix AZ', 'https://cityofspice.com/']
};
const meal = (name, detail, query = '', website = '') => ({ name, detail, query, website });
const at = (key, detail) => {
  const [name, description, query, website] = restaurants[key];
  return meal(name, detail || description, query, website);
};
const stop = (name, query = name, detail = '', optional = false) => ({ name, query, detail, optional });
const plans = [
  {
    date: 'Fri · Dec 4', title: 'Phoenix → Los Angeles',
    weather: ['LA 18° / 9°C', 'Cloudy; a shower is possible.', weatherLinks.la],
    stops: [stop('Phoenix departure', 'Phoenix AZ', 'Finish work, then leave around 4 PM MST if practical.'), stop('Palm Desert meal stop', 'Palm Desert CA', 'Dinner only if arrival is before restaurant closing.'), stop('Ramada by Wyndham Burbank Airport · check-in', 'Ramada by Wyndham Burbank Airport 2900 N San Fernando Blvd Burbank CA', 'Reserved for December 4–10. Call ahead if arrival may be after midnight.')],
    lunch: meal('Before departure in Phoenix', 'Eat before the evening drive or bring a simple road meal.'),
    dinner: at('monsoon', 'Indian dinner in Palm Desert if arrival is before closing; otherwise take a flexible road meal.'),
    note: 'Expect a late LA arrival after the Friday evening drive. Arizona is one hour ahead of California in December.'
  },
  {
    date: 'Sat · Dec 5', title: 'Hollywood & city views',
    weather: ['LA 19° / 12°C', 'Clouds and sun; a shower is possible.', weatherLinks.la],
    stops: [stop('Griffith Observatory grounds · Hollywood Sign viewpoint', 'Griffith Observatory Hollywood Sign view', 'Outdoor viewpoint for the Sign and city before sunset; no hike planned.'), stop('Hollywood Walk of Fame', 'Hollywood Walk of Fame Los Angeles'), stop('TCL Chinese Theatre', 'TCL Chinese Theatre Hollywood'), stop('Dolby Theatre', 'Dolby Theatre Hollywood')],
    lunch: at('flavor', 'Burbank Indian lunch after a slower start.'),
    dinner: at('weho', 'Indian dinner near Hollywood or West Hollywood.'),
    note: 'A lighter day after the late arrival. Prioritize the outdoor Griffith viewpoint and choose a short Hollywood walk.'
  },
  {
    date: 'Sun · Dec 6', title: 'Malibu & beaches',
    weather: ['LA 19° / 10°C', 'Mostly cloudy outlook; recheck the coast.', weatherLinks.la],
    stops: [stop('El Matador State Beach', 'El Matador State Beach Malibu', '', true), stop('Point Dume', 'Point Dume Malibu', '', true), stop('Malibu Pier'), stop('Venice Canals', 'Venice Canals Los Angeles', '', true), stop('Venice Beach', 'Venice Beach California', '', true), stop('Santa Monica Pier', 'Santa Monica Pier', 'Aim for sunset if timing works.'), stop('Return to Burbank hotel', 'Burbank CA', 'Allow for evening traffic after Santa Monica.')],
    lunch: at('fitoor', 'Indian lunch near Santa Monica Pier, between coastal stops.'),
    dinner: at('flavor', 'Indian dinner in Burbank if you return before closing; otherwise eat near Santa Monica before the drive.'),
    note: 'Choose Malibu Pier and Santa Monica Pier first; other stops depend on traffic. Return to the same Burbank hotel after sunset.'
  },
  {
    date: 'Mon · Dec 7', title: 'Disneyland Park',
    weather: ['Anaheim 21° / 10°C', 'Sunny outlook; cool after dark.', weatherLinks.anaheim],
    stops: [stop('Burbank hotel departure', 'Burbank CA', 'Allow extra time for the drive to Anaheim.'), stop('Disneyland Park', 'Disneyland Park Anaheim'), stop('Star Wars: Galaxy’s Edge', 'Star Wars Galaxys Edge Disneyland'), stop('Holiday parade', 'Disneyland holiday parade', '', true), stop('Nighttime entertainment', 'Disneyland fireworks', '', true), stop('Return to Burbank hotel', 'Burbank CA', 'Expect a longer drive after the park.')],
    lunch: meal('Inside Disneyland Park', 'No convenient Indian meal inside the park was verified; use park dining.', 'Disneyland Park restaurants'),
    dinner: at('urban', 'Optional Indian dinner in Garden Grove before the Burbank drive; it adds a detour. Otherwise use park dining or eat near the hotel if timing allows.'),
    note: 'Disneyland Park tickets are booked for Dec 7. Verify the park reservation for that date. Use shows and seated breaks to pace the day, and budget for the round trip to Burbank.'
  },
  {
    date: 'Tue · Dec 8', title: 'Los Angeles highlights',
    weather: ['LA 20° / 11°C', 'Sunny outlook.', weatherLinks.la],
    stops: [stop('Beverly Hills Sign', 'Beverly Hills Sign', 'Easy city photo stop.'), stop('Rodeo Drive', 'Rodeo Drive Beverly Hills', 'Short stroll for architecture and window shopping.'), stop('Lake Hollywood Park · Hollywood Sign view', 'Lake Hollywood Park Hollywood Sign', 'Optional closer photo stop if time and traffic allow; no hike required.', true), stop('Grand Central Market', 'Grand Central Market Los Angeles', 'Optional food stop if choosing downtown.', true), stop('The Grove', 'The Grove Los Angeles', '', true), stop('Olvera Street', 'Olvera Street Los Angeles', 'Optional cultural street stop.', true)],
    lunch: at('weho'),
    dinner: at('flavor', 'Burbank dinner after the city day.'),
    note: 'Choose a Westside or downtown focus; crossing all of LA in one day adds traffic.'
  },
  {
    date: 'Wed · Dec 9', title: 'Universal Studios Hollywood',
    weather: ['LA 20° / 11°C', 'Sunny outlook.', weatherLinks.la],
    stops: [stop('Universal Studios Hollywood'), stop('Studio Tour', 'Universal Studios Hollywood Studio Tour'), stop('Super Nintendo World', 'Super Nintendo World Universal Studios Hollywood'), stop('Wizarding World of Harry Potter', 'Wizarding World of Harry Potter Universal Studios Hollywood'), stop('WaterWorld show', 'WaterWorld Universal Studios Hollywood'), stop('Universal CityWalk', 'Universal CityWalk Hollywood')],
    lunch: meal('Inside Universal Studios', 'No Indian restaurant inside the park was verified; use park dining for lunch.', 'Universal Studios Hollywood restaurants'),
    dinner: at('flavor', 'Burbank dinner after the park.'),
    note: 'Universal Studios Hollywood tickets are booked for Dec 9. Check showtimes and plan seated breaks. The Studio Tour is included; rides are optional.'
  },
  {
    date: 'Thu · Dec 10', title: 'Los Angeles → Las Vegas',
    weather: ['Vegas 16° / 4°C', 'Sunny; cool after sunset.', weatherLinks.vegas],
    stops: [stop('Los Angeles departure', 'Los Angeles CA', 'Leave in the morning or around midday for a comfortable drive.'), stop('I-15 lunch and stretch break', 'restaurants near I-15 Barstow CA'), stop('Travelsuites Inn · check-in', 'Travelsuites Inn 2830 S Las Vegas Blvd Las Vegas NV', 'Reserved for Dec 10–13. Check-in starts at 3 PM; free guest parking.'), stop('Short Strip evening', 'SAHARA Las Vegas', 'See one nearby resort area after the drive, only if energy allows.', true)],
    lunch: meal('Flexible lunch along I-15', 'Choose a convenient stop in or near Barstow; bring snacks and water.', 'restaurants near I-15 Barstow CA'),
    dinner: at('mintvegas', 'Indian dinner near the Strip after checking in; confirm hours.'),
    note: 'The nonstop LA–Vegas drive is about 4–5 hours; allow longer for traffic and breaks. California and Nevada share the same time zone in December.'
  },
  {
    date: 'Fri · Dec 11', title: 'Sphere & Las Vegas Strip',
    weather: ['Vegas 17° / 4°C', 'Mostly sunny; cool after sunset.', weatherLinks.vegas],
    stops: [stop('Sphere · Wizard of Oz', 'Sphere Las Vegas', 'Tickets booked for the 11 AM show. Aim to arrive by 10:15 AM.'), stop('The Venetian', 'The Venetian Las Vegas', 'Explore one resort area after the show.'), stop('Bellagio Conservatory', 'Bellagio Conservatory Las Vegas', 'Optional indoor stop.', true), stop('Bellagio Fountains', 'Fountains of Bellagio Las Vegas', 'Optional evening viewpoint if operating.', true)],
    lunch: at('mintvegas', 'Indian lunch after the show if convenient; otherwise eat near Sphere.'),
    dinner: at('taj', 'Indian dinner on the south Strip, or choose a restaurant near your hotel.'),
    note: 'For the booked 11 AM show, leave Travelsuites around 9–9:15 AM if using the SAHARA Monorail Station. The station and Sphere both require some walking. Check the ticket for entry details.'
  },
  {
    date: 'Sat · Dec 12', title: 'Red Rock Canyon scenic drive',
    weather: ['Vegas 16° / 3°C', 'Plenty of sun; chilly morning.', weatherLinks.vegas],
    stops: [stop('Red Rock Canyon Scenic Drive', 'Red Rock Canyon Scenic Drive', 'Reserve an early timed-entry slot for the 13-mile loop; hiking is optional.'), stop('Calico Hills overlook', 'Calico Hills Red Rock Canyon', 'Short scenic photo stop.', true), stop('Las Vegas return', 'Travelsuites Inn 2830 S Las Vegas Blvd Las Vegas NV', 'Keep the afternoon open for lunch and rest.')],
    lunch: meal('Flexible lunch after Red Rock', 'Choose a convenient restaurant on the way back to the city.', 'restaurants near Red Rock Canyon Las Vegas'),
    dinner: at('mintvegas', 'Indian dinner near the Strip if convenient; otherwise eat near the hotel.'),
    note: 'Saturday is busier at Red Rock; 9 AM–3 PM is the peak window. Reserve an early entry, use designated viewpoints, and return before the 5 PM December closing time.'
  },
  {
    date: 'Sun · Dec 13', title: 'Las Vegas → Phoenix',
    weather: ['Vegas 14° / 2°C', 'Partly sunny; recheck before driving.', weatherLinks.vegas],
    stops: [stop('Las Vegas departure', 'Las Vegas NV', 'Leave in the morning for a relaxed return.'), stop('Hemenway Valley Park', 'Hemenway Valley Park Boulder City NV', 'Optional Lake Mead view; bighorn sheep sightings are never guaranteed.', true), stop('Lakeview Scenic Overlook', 'Lakeview Scenic Overlook Hoover Dam Access Road NV', 'Optional roadside panorama on the Hoover Dam approach.', true), stop('Hoover Dam exterior viewpoints', 'Hoover Dam', 'Optional outdoor view only; allow extra time for parking and security.', true), stop('Willow Beach Scenic Overlook', 'Willow Beach Scenic Overlook US 93 AZ', 'Optional roadside view of Black Canyon and the Colorado River.', true), stop('Kingman road break', 'Kingman AZ', 'Convenient lunch and stretch stop.'), stop('Joshua Forest Scenic Road', 'Joshua Forest Scenic Road US 93 AZ', 'Optional scenery along US 93 between Wikieup and Wickenburg; stop only at a safe designated pullout.', true), stop('Phoenix arrival', 'Phoenix AZ')],
    lunch: meal('Flexible road lunch', 'Choose Kingman or another convenient stop. No Indian meal is planned along this leg.', 'restaurants Kingman AZ'),
    dinner: at('city', 'Indian dinner in Phoenix after returning.'),
    note: 'All viewpoints are optional; choose based on daylight, weather, and energy. Hoover Dam adds time. Phoenix is one hour ahead of Las Vegas in December. Recheck weather and roads.'
  }
];

const dialog = document.getElementById('day-dialog');
function link(label, href) {
  const a = document.createElement('a');
  a.textContent = label;
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function openDay(index) {
  const plan = plans[index];
  document.getElementById('dialog-date').textContent = plan.date;
  document.getElementById('dialog-title').textContent = plan.title;
  document.getElementById('dialog-temperature').textContent = plan.weather[0];
  document.getElementById('dialog-forecast').textContent = plan.weather[1];
  document.getElementById('dialog-weather-link').href = plan.weather[2];
  document.getElementById('dialog-weather-source').textContent = plan.weather[2].includes('open-meteo.com') ? 'Open-Meteo · refreshed forecast' : 'AccuWeather outlook · checked Dec 2';
  document.getElementById('dialog-note').textContent = plan.note;
  const stops = document.getElementById('dialog-stops');
  stops.replaceChildren();
  for (const item of plan.stops) {
    const row = document.createElement('li');
    const copy = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = item.name;
    copy.append(name);
    if (item.optional) {
      const badge = document.createElement('span');
      badge.className = 'optional';
      badge.textContent = 'Optional';
      copy.append(badge);
    }
    if (item.detail) {
      const detail = document.createElement('small');
      detail.textContent = item.detail;
      copy.append(detail);
    }
    row.append(copy, link('Maps ↗', mapsUrl(item.query)));
    stops.append(row);
  }
  const meals = document.getElementById('dialog-meals');
  meals.replaceChildren();
  for (const [label, item] of [['Lunch', plan.lunch], ['Dinner', plan.dinner]]) {
    const card = document.createElement('div');
    card.className = 'meal-card';
    const heading = document.createElement('small');
    heading.textContent = label;
    const name = document.createElement('strong');
    name.textContent = item.name;
    const detail = document.createElement('p');
    detail.textContent = item.detail;
    const links = document.createElement('div');
    links.className = 'meal-links';
    if (item.query) links.append(link('Google Maps ↗', mapsUrl(item.query)));
    if (item.website) links.append(link('Website ↗', item.website));
    card.append(heading, name, detail, links);
    meals.append(card);
  }
  dialog.showModal();
  document.body.classList.add('modal-open');
}
const daySkies = [
  ['rain', 'Showers possible'],
  ['cloud', 'Clouds & sun'],
  ['cloud', 'Mostly cloudy'],
  ['sun', 'Sunny'],
  ['sun', 'Sunny'],
  ['sun', 'Sunny'],
  ['sun', 'Sunny'],
  ['sun', 'Sunny'],
  ['sun', 'Sunny'],
  ['rain', 'Rain possible']
];
document.querySelectorAll('.day[data-day-index]').forEach(card => {
  const index = Number(card.dataset.dayIndex);
  const [sky, forecast] = daySkies[index];
  card.dataset.sky = sky;
  const badge = document.createElement('span');
  badge.className = 'day-weather';
  badge.title = 'AccuWeather forecast snapshot checked November 30, 2026';
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#icon-${sky === 'snow' ? 'cold' : sky}`);
  icon.append(use);
  const label = document.createElement('span');
  label.textContent = forecast;
  const temperature = document.createElement('b');
  temperature.textContent = plans[index].weather[0].replace(/^[^\d]*/, '');
  badge.append(icon, label, temperature);
  card.querySelector('h3').after(badge);
  card.addEventListener('click', () => openDay(index));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openDay(index);
    }
  });
});
const forecastDates = ['2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'];
const forecastPlaces = ['la', 'la', 'la', 'anaheim', 'la', 'la', 'vegas', 'vegas', 'vegas', 'vegas'];
const forecastCoordinates = {
  la: [34.0522, -118.2437], anaheim: [33.8366, -117.9143],
  vegas: [36.1699, -115.1398]
};
function outlook(code, high) {
  if (code >= 71 && code <= 77 || code >= 85 && code <= 86) return ['snow', 'Snow possible'];
  if (code >= 51 && code <= 67 || code >= 80 && code <= 82 || code >= 95) return ['rain', 'Rain possible'];
  if (high <= 6 && code <= 2) return ['cold', 'Cold & partly clear'];
  if (code === 0 || code === 1) return ['sun', 'Sunny'];
  if (code === 2) return ['cloud', 'Partly cloudy'];
  return ['cloud', 'Cloudy'];
}
function paintDay(index) {
  const card = document.querySelector(`.day[data-day-index="${index}"]`);
  const [sky, label] = daySkies[index];
  card.dataset.sky = sky;
  card.querySelector('.day-weather use').setAttribute('href', `#icon-${sky === 'snow' ? 'cold' : sky}`);
  card.querySelector('.day-weather span').textContent = label;
  card.querySelector('.day-weather b').textContent = plans[index].weather[0].replace(/^[^\d−-]*/, '');
}
document.getElementById('refresh-weather').addEventListener('click', async () => {
  const button = document.getElementById('refresh-weather');
  const status = document.getElementById('forecast-status');
  button.disabled = true;
  status.textContent = 'Checking the latest forecast…';
  try {
    const places = Object.keys(forecastCoordinates);
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.searchParams.set('latitude', places.map(place => forecastCoordinates[place][0]).join(','));
    url.searchParams.set('longitude', places.map(place => forecastCoordinates[place][1]).join(','));
    url.searchParams.set('daily', 'weather_code,temperature_2m_max,temperature_2m_min');
    url.searchParams.set('temperature_unit', 'celsius');
    url.searchParams.set('timezone', 'auto');
    url.searchParams.set('forecast_days', '16');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    let response;
    try {
      response = await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timeout);
    }
    if (!response.ok) throw new Error('Forecast service unavailable');
    const payload = await response.json();
    if (!Array.isArray(payload) || payload.length !== places.length) throw new Error('Incomplete forecast');
    const data = Object.fromEntries(places.map((place, i) => [place, payload[i].daily]));
    let updated = 0;
    for (let i = 0; i < plans.length; i++) {
      const daily = data[forecastPlaces[i]];
      const j = daily?.time?.indexOf(forecastDates[i]) ?? -1;
      if (j < 0) continue;
      const high = daily.temperature_2m_max[j];
      const low = daily.temperature_2m_min[j];
      const code = daily.weather_code[j];
      if (![high, low, code].every(Number.isFinite)) continue;
      daySkies[i] = outlook(code, high);
      plans[i].weather[0] = `${forecastPlaces[i] === 'la' ? 'LA' : forecastPlaces[i] === 'vegas' ? 'Vegas' : 'Anaheim'} ${Math.round(high)}° / ${Math.round(low)}°C`;
      plans[i].weather[1] = `${daySkies[i][1]}. Open-Meteo forecast; check conditions before travel.`;
      plans[i].weather[2] = 'https://open-meteo.com/en/docs';
      paintDay(i);
      document.querySelector(`.day[data-day-index="${i}"] .day-weather`).title = 'Refreshed Open-Meteo forecast';
      updated++;
    }
    if (!updated) throw new Error('Trip dates are outside the available 16-day forecast');
    const tileDays = [[0, 1, 2], [3, 4, 5], [6, 7], [8], [9]];
    document.querySelectorAll('.weather-tile').forEach((tile, tileIndex) => {
      const indices = tileDays[tileIndex].filter(i => plans[i].weather[2] === 'https://open-meteo.com/en/docs');
      if (!indices.length) return;
      const temps = indices.map(i => plans[i].weather[0].match(/(−?-?\d+)° \/ (−?-?\d+)°C/)).filter(Boolean);
      if (!temps.length) return;
      const highs = temps.map(match => Number(match[1]));
      const lows = temps.map(match => Number(match[2]));
      tile.querySelector('strong').textContent = indices.length === 1 ? `${highs[0]}° / ${lows[0]}°C` : `${Math.min(...lows)}–${Math.max(...highs)}°C`;
      tile.querySelector('small').textContent = indices.length === 1 ? daySkies[indices[0]][1] + '.' : 'Daily outlook is shown on the itinerary cards.';
      tile.querySelector('em').textContent = 'Open-Meteo ↗';
      tile.href = 'https://open-meteo.com/en/docs';
    });
    document.getElementById('forecast-source').textContent = 'Refreshed forecast · Open-Meteo';
    status.textContent = `${updated} of ${plans.length} trip days updated · ${new Date().toLocaleString()}`;
  } catch (error) {
    status.textContent = `Could not refresh: ${error.message}. Saved forecast remains visible.`;
  } finally {
    button.disabled = false;
  }
});
document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
document.getElementById('dialog-done').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
