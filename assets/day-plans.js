const mapsUrl = query => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
const weatherLinks = {
  la: 'https://www.accuweather.com/en/us/los-angeles/90012/10-day-weather-forecast/347625',
  anaheim: 'https://www.accuweather.com/en/us/anaheim/92805/10-day-weather-forecast/327150',
  springdale: 'https://www.accuweather.com/en/us/springdale/84767/10-day-weather-forecast/2196018',
  bryce: 'https://www.accuweather.com/en/us/bryce-canyon/84764/10-day-weather-forecast/2628067',
  page: 'https://www.accuweather.com/en/us/page/86040/10-day-weather-forecast/2132885',
  grand: 'https://www.accuweather.com/en/us/grand-canyon/86023/10-day-weather-forecast/2123834'
};
const restaurants = {
  monsoon: ['Monsoon Indian Cuisine · Palm Desert', '72221 Highway 111; dinner service is listed to 9 PM.', 'Monsoon Indian Cuisine Palm Desert CA', 'https://monsoonindianrestaurant.com/'],
  flavor: ['Flavor of India · Burbank', '161 E Orange Grove Ave; lunch and dinner daily.', 'Flavor of India Burbank CA', 'https://flavorofindia.com/store-location/burbank/'],
  weho: ['Flavor of India · West Hollywood', '7950 Sunset Blvd; lunch or dinner during the LA day.', 'Flavor of India West Hollywood CA', 'https://flavorofindia.com/contact/'],
  fitoor: ['Fitoor · Santa Monica', '1755 Ocean Ave; Indian food near the pier.', 'Fitoor Santa Monica CA', 'https://www.eatdrinkfitoor.com/santa-monica-ca'],
  urban: ['Urban Punjab · Garden Grove', '12549 Harbor Blvd; near the Anaheim stay.', 'Urban Punjab Garden Grove CA', 'https://theurbanpunjab.com/'],
  mint: ['Mint Indian Bistro · St. George', '918 N 2720 E; dine in or pick up before Zion.', 'Mint Indian Bistro St George UT', 'https://www.mintbistro.com/locations/st-george-utah/'],
  little: ['Little India · Page', '614 N Navajo Dr; lunch and dinner service.', 'Little India Page AZ', 'https://littleindiaut.com/locations/'],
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
    date: 'Thu · Dec 3', title: 'Phoenix → Los Angeles',
    weather: ['LA 70° / 57°F', 'Passing shower possible near arrival.', weatherLinks.la],
    stops: [stop('Phoenix departure', 'Phoenix AZ', 'Leave around 4 PM MST.'), stop('Palm Desert meal stop', 'Palm Desert CA'), stop('Glendale / Burbank overnight', 'Burbank CA')],
    lunch: meal('Before departure in Phoenix', 'Eat before the 4 PM drive or bring a simple road meal.'),
    dinner: at('monsoon', 'Indian dinner in Palm Desert if arrival is before closing.'),
    note: 'Confirm dinner timing; Palm Desert is a meal stop, not a sightseeing detour.'
  },
  {
    date: 'Fri · Dec 4', title: 'Work + Hollywood',
    weather: ['LA 64° / 48°F', 'A morning shower is possible.', weatherLinks.la],
    stops: [stop('Griffith Observatory', 'Griffith Observatory Los Angeles', 'Aim for the view near sunset.'), stop('Hollywood Walk of Fame', 'Hollywood Walk of Fame Los Angeles'), stop('TCL Chinese Theatre', 'TCL Chinese Theatre Hollywood'), stop('Dolby Theatre', 'Dolby Theatre Hollywood')],
    lunch: at('flavor', 'Burbank lunch if the work schedule allows.'),
    dinner: at('flavor'),
    note: 'Keep Hollywood stops short after work, especially if rain lingers.'
  },
  {
    date: 'Sat · Dec 5', title: 'Universal Studios Hollywood',
    weather: ['LA 67° / 53°F', 'Clouds and sun; a shower is possible.', weatherLinks.la],
    stops: [stop('Universal Studios Hollywood'), stop('Studio Tour', 'Universal Studios Hollywood Studio Tour'), stop('Super Nintendo World', 'Super Nintendo World Universal Studios Hollywood'), stop('Wizarding World of Harry Potter', 'Wizarding World of Harry Potter Universal Studios Hollywood'), stop('WaterWorld show', 'WaterWorld Universal Studios Hollywood'), stop('Universal CityWalk', 'Universal CityWalk Hollywood')],
    lunch: meal('Inside Universal Studios', 'No Indian restaurant inside the park was verified; use park dining for lunch.', 'Universal Studios Hollywood restaurants'),
    dinner: at('flavor', 'Burbank dinner after the park.'),
    note: 'Check showtimes and plan seated breaks. This can be a long day on foot.'
  },
  {
    date: 'Sun · Dec 6', title: 'Malibu & beaches',
    weather: ['LA 66° / 50°F', 'Mostly cloudy outlook; recheck the coast.', weatherLinks.la],
    stops: [stop('El Matador State Beach', 'El Matador State Beach Malibu', '', true), stop('Point Dume', 'Point Dume Malibu', '', true), stop('Malibu Pier'), stop('Venice Canals', 'Venice Canals Los Angeles', '', true), stop('Venice Beach', 'Venice Beach California', '', true), stop('Santa Monica Pier', 'Santa Monica Pier', 'Aim for sunset if timing works.')],
    lunch: at('fitoor', 'Indian lunch near Santa Monica Pier, between coastal stops.'),
    dinner: at('urban', 'Indian dinner near the Anaheim overnight stop.'),
    note: 'Choose Malibu Pier and Santa Monica Pier first; other beach stops depend on traffic and energy.'
  },
  {
    date: 'Mon · Dec 7', title: 'Disneyland Park',
    weather: ['Anaheim 69° / 50°F', 'Sunny outlook; cool after dark.', weatherLinks.anaheim],
    stops: [stop('Disneyland Park', 'Disneyland Park Anaheim'), stop('Star Wars: Galaxy’s Edge', 'Star Wars Galaxys Edge Disneyland'), stop('Holiday parade', 'Disneyland holiday parade', '', true), stop('Nighttime entertainment', 'Disneyland fireworks', '', true)],
    lunch: meal('Inside Disneyland Park', 'No convenient Indian meal inside the park was verified; use park dining.', 'Disneyland Park restaurants'),
    dinner: at('urban', 'Indian dinner after leaving the park.'),
    note: 'Use shows and seated breaks to pace the full park day.'
  },
  {
    date: 'Tue · Dec 8', title: 'Los Angeles highlights',
    weather: ['LA 68° / 51°F', 'Sunny outlook.', weatherLinks.la],
    stops: [stop('Getty Center', 'Getty Center Los Angeles', 'Main art and culture stop.'), stop('Beverly Hills Sign', 'Beverly Hills Sign', '', true), stop('Rodeo Drive', 'Rodeo Drive Beverly Hills', '', true), stop('Grand Central Market', 'Grand Central Market Los Angeles', '', true), stop('Urban Light at LACMA', 'Urban Light LACMA', '', true), stop('The Grove', 'The Grove Los Angeles', '', true), stop('Olvera Street', 'Olvera Street Los Angeles', 'Additional cultural option.', true)],
    lunch: at('weho'),
    dinner: at('flavor', 'Burbank dinner after the city day.'),
    note: 'Choose a Westside or downtown focus; crossing all of LA in one day adds traffic.'
  },
  {
    date: 'Wed · Dec 9', title: 'Los Angeles → Zion',
    weather: ['Springdale 52° / 32°F', 'Sunny; cold after sunset.', weatherLinks.springdale],
    stops: [stop('Los Angeles departure', 'Los Angeles CA', 'Leave around 6 AM PST.'), stop('St. George meal stop', 'St George UT'), stop('Springdale overnight', 'Springdale UT')],
    lunch: at('mint', 'Indian lunch in St. George before Zion.'),
    dinner: meal('Springdale local dining', 'No convenient Indian restaurant in Springdale was verified.', 'Springdale UT restaurants'),
    note: 'Allow 7–9 hours plus stops and the one-hour time change.'
  },
  {
    date: 'Thu · Dec 10', title: 'Zion National Park',
    weather: ['Springdale 53° / 33°F', 'Sunny; canyon mornings are cold.', weatherLinks.springdale],
    stops: [stop('Zion Visitor Center', 'Zion National Park Visitor Center'), stop('Court of the Patriarchs', 'Court of the Patriarchs Zion'), stop('Zion Canyon Scenic Drive'), stop('Temple of Sinawava', 'Temple of Sinawava Zion'), stop('Riverside Walk', 'Riverside Walk Zion', 'Optional walk.', true), stop('Canyon Overlook', 'Canyon Overlook Trail Zion', 'Optional trail; check footing.', true)],
    lunch: meal('Park or Springdale local dining', 'No convenient Indian restaurant near Zion was verified.', 'Springdale UT restaurants'),
    dinner: meal('Springdale local dining', 'St. George has Indian restaurants but requires a separate drive.', 'Springdale UT restaurants'),
    note: 'Confirm shuttle or private-car access and road conditions before entering the canyon.'
  },
  {
    date: 'Fri · Dec 11', title: 'Bryce Canyon → Kanab',
    weather: ['Bryce 41° / 15°F', 'Partly sunny; very cold at the rim.', weatherLinks.bryce],
    stops: [stop('Red Canyon tunnels', 'Red Canyon Utah'), stop('Sunrise Point', 'Sunrise Point Bryce Canyon', '', true), stop('Sunset Point', 'Sunset Point Bryce Canyon', 'Main overlook.'), stop('Inspiration Point', 'Inspiration Point Bryce Canyon', 'Main overlook.'), stop('Bryce Point', 'Bryce Point Bryce Canyon', '', true), stop('Kanab overnight', 'Kanab UT')],
    lunch: meal('Bryce Canyon City local dining', 'No convenient Indian restaurant near Bryce was verified.', 'Bryce Canyon City restaurants'),
    dinner: meal('Kanab local dining', 'No currently open Indian restaurant in Kanab was verified.', 'Kanab UT restaurants'),
    note: 'Focus on two main overlooks and reach Kanab before dark if conditions allow.'
  },
  {
    date: 'Sat · Dec 12', title: 'Page, Arizona',
    weather: ['Page 39° / 32°F', 'Mostly cloudy and chilly.', weatherLinks.page],
    stops: [stop('Wahweap Overlook', 'Wahweap Overlook Page AZ'), stop('Lake Powell', 'Lake Powell Page AZ'), stop('Glen Canyon Dam'), stop('Antelope Canyon tour', 'Antelope Canyon Page AZ', 'Guided tour; verify stairs and footing.', true), stop('Horseshoe Bend', 'Horseshoe Bend Page AZ', '1.5-mile round-trip walk.', true)],
    lunch: at('little', 'Indian lunch in Page; listed service is 11:30 AM–2:30 PM.'),
    dinner: at('little', 'Indian dinner in Page; confirm hours before arriving.'),
    note: 'Reserve Antelope Canyon only if its walking requirements fit. Horseshoe Bend is optional.'
  },
  {
    date: 'Sun · Dec 13', title: 'Grand Canyon → Phoenix',
    weather: ['Grand Canyon 43° / 18°F', 'Snow or rain possible; check roads.', weatherLinks.grand],
    stops: [stop('Desert View Watchtower', 'Desert View Watchtower Grand Canyon'), stop('Navajo Point', 'Navajo Point Grand Canyon', '', true), stop('Lipan Point', 'Lipan Point Grand Canyon', '', true), stop('Mather Point', 'Mather Point Grand Canyon'), stop('Yavapai Point', 'Yavapai Point Grand Canyon', '', true), stop('Grand Canyon Village', 'Grand Canyon Village AZ'), stop('Delhi Palace · Flagstaff', 'Delhi Palace Flagstaff AZ', 'Optional Indian lunch only if passing before 2:30 PM.', true)],
    lunch: meal('Grand Canyon area or Flagstaff', 'No convenient Indian restaurant on the South Rim was verified. Delhi Palace in Flagstaff closes lunch at 2:30 PM.', 'Grand Canyon South Rim restaurants', 'https://flagstaffdelhipalace.com/'),
    dinner: at('city', 'Indian dinner in Phoenix after returning home.'),
    note: 'Choose two or three overlooks and leave early if snow or ice affects the return.'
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
document.querySelectorAll('.day[data-day-index]').forEach(card => {
  const index = Number(card.dataset.dayIndex);
  card.addEventListener('click', () => openDay(index));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openDay(index);
    }
  });
});
document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
document.getElementById('dialog-done').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
