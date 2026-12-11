// Tripcraft - travel.js
(function(){
  let s = document.createElement("style");
  s.innerHTML = `
    #travelForm input, #travelForm select{ transition: all 0.3s ease !important; }
    #travelForm input:hover, #travelForm select:hover,
    #travelForm input:focus, #travelForm select:focus{
      border-color: #00a8b5 !important;
      box-shadow: 0 0 0 2px rgba(0,168,181,0.18), 0 4px 14px rgba(0,168,181,0.22) !important;
      outline: none !important;
    }
    .activity{ display:flex; gap:12px; align-items:center; background:#fff; border-radius:12px; padding:12px; margin:10px 0; border:1px solid #eee; }
    .place-img{width:110px; height:80px; object-fit:cover; border-radius:10px; flex-shrink:0;}
    .activity-text{flex:1;}
  `;
  document.head.appendChild(s);
})();

// Places data by destination - ALL 7 DAYS EACH
const PLACES = {
  "Hunza": {
    "Adventure": [
      {name:"Attabad Lake - Boating", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Hussaini Hanging Bridge", img:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400"},
      {name:"Passu Cones Trek", img:"https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=400"},
      {name:"Khunjerab Pass", img:"https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=400"},
      {name:"Rafting - Hunza River", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Paragliding - Karimabad", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Zipline - Hussaini Village", img:"https://images.unsplash.com/photo-1551632811-561732d1e306?w=400"}
    ],
    "Nature": [
      {name:"Eagle's Nest View Point", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Attabad Lake", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Passu Glacier View", img:"https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=400"},
      {name:"Borith Lake", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Rakaposhi View Point", img:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400"},
      {name:"Duikar Valley - Sunset Point", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"},
      {name:"Gulmit Village - Nature Walk", img:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"}
    ],
    "Historical": [
      {name:"Baltit Fort", img:"https://images.unsplash.com/photo-1576487248805-cf45f4f6d287?w=400"},
      {name:"Altit Fort", img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"},
      {name:"Ganish Old Village - 1000 Years Old", img:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400"},
      {name:"Sacred Rock of Hunza", img:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"},
      {name:"Karimabad Old Town Walk", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Gulmit Museum", img:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400"},
      {name:"Altit Old Village", img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"}
    ],
    "Food": [
      {name:"Hunza Cafe - Apricot Cake", img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"},
      {name:"Chapshuro - Local Dish", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"},
      {name:"Hunza Apricot & Dry Fruits", img:"https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=400"},
      {name:"Tumoro - Local Bread", img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"},
      {name:"Diram - Hunza Special", img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400"},
      {name:"Hunza Cherry Juice", img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400"},
      {name:"Local Trout Fish - Attabad", img:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400"}
    ],
    "Shopping": [
      {name:"Karimabad Bazaar", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Hunza Handicrafts & Shawls", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Local Dry Fruits Market", img:"https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=400"},
      {name:"Apricot Oil & Local Products", img:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400"},
      {name:"Gemstones Market - Karimabad", img:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"},
      {name:"Woolen Caps & Sweaters", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Hunza Silk Scarves", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"}
    ]
  },
  "Naran Kaghan": {
    "Adventure": [
      {name:"Lake Saif-ul-Malook - Jeep Track", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Babusar Top", img:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400"},
      {name:"Kunhar River Rafting", img:"https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=400"},
      {name:"Lalazar Jeep Safari", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Ansoo Lake Trek", img:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400"},
      {name:"Dudipatsar Lake Trek", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Siri Paye - Horse Riding", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"}
    ],
    "Nature": [
      {name:"Lake Saif-ul-Malook", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Lulusar Lake", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Lalazar Meadows", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"},
      {name:"Shogran Siri Paye", img:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"},
      {name:"Shogran Valley View", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Batakundi - River View", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Kiwai Waterfall", img:"https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=400"}
    ],
    "Historical": [
      {name:"Naran Old Bazaar", img:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400"},
      {name:"Kaghan Valley View Points", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Saif-ul-Malook Legend Point", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Balakot Old Town", img:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"},
      {name:"Mansehra Rock Edicts", img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"},
      {name:"Shogran Old Forest Rest House", img:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"},
      {name:"Jared Old Bridge", img:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400"}
    ],
    "Food": [
      {name:"Trout Fish - Naran Famous", img:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400"},
      {name:"Desi Karahi - Naran Bazaar", img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"},
      {name:"Kawa - Babusar Top", img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400"},
      {name:"Charsi Tikka - Balakot", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"},
      {name:"Kaghan Trout & Chips", img:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400"},
      {name:"Local Chai - Mall Road Naran", img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400"},
      {name:"BBQ Night - Naran", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"}
    ],
    "Shopping": [
      {name:"Naran Main Bazaar", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Woolen Shawls & Jackets", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Dry Fruits & Handicrafts", img:"https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=400"},
      {name:"Local Honey - Kaghan", img:"https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400"},
      {name:"Wooden Handicrafts", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Pashmina Shawls", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Souvenir Shops - Naran", img:"https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=400"}
    ]
  },
  "Kashmir": {
    "Adventure": [
      {name:"Pir Chinasi Trek", img:"https://images.unsplash.com/photo-1551632811-561732d1e306?w=400"},
      {name:"Ganga Choti Trek", img:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400"},
      {name:"Neelum Valley Jeep Safari", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Banjosa Lake Boating", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Ratti Gali Lake Trek", img:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400"},
      {name:"Arang Kel - Cable Car", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Taobat - Adventure Drive", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"}
    ],
    "Nature": [
      {name:"Neelum Valley", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"},
      {name:"Banjosa Lake", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"},
      {name:"Ratti Gali Lake", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400"},
      {name:"Keran Valley", img:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"},
      {name:"Pir Chinasi Top", img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"},
      {name:"Arang Kel Meadows", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"},
      {name:"Sharda Valley", img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"}
    ],
    "Historical": [
      {name:"Red Fort - Muzaffarabad", img:"https://images.unsplash.com/photo-1576487248805-cf45f4f6d287?w=400"},
      {name:"Sharda Temple - Neelum", img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"},
      {name:"Pir Chinasi Shrine", img:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400"},
      {name:"Muzaffarabad Old Bazaar", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Sharda Old University", img:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"},
      {name:"Patika Old Town", img:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400"},
      {name:"Keran Old Village", img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"}
    ],
    "Food": [
      {name:"Kashmiri Chai", img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400"},
      {name:"Rogan Josh - Muzaffarabad", img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400"},
      {name:"Kashmiri Wazwan", img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"},
      {name:"Dumba Karahi - Lala Latif", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"},
      {name:"Trout Fish - Neelum", img:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400"},
      {name:"Bakarkhani - Local", img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"},
      {name:"Kashmiri Rajma Chawal", img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400"}
    ],
    "Shopping": [
      {name:"Muzaffarabad Bazaar", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Kashmiri Shawls - Pashmina", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Walnut Wood Handicrafts", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Kashmiri Carpets", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"},
      {name:"Walnut & Dry Fruits - Kashmir", img:"https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=400"},
      {name:"Pheran - Kashmiri Dress", img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400"},
      {name:"Kashmiri Jewellery", img:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"}
    ]
  }
};

// Budget calculator - DESTINATION WISE UPDATED
function calculateBudget() {
  let daysEl = document.getElementById('days');
  let travelersEl = document.getElementById('travelers');
  let driverEl = document.getElementById('driverSelect');
  let transportEl = document.getElementById('needTransport');
  let budgetEl = document.getElementById('budget');
  if (!daysEl || !travelersEl || !budgetEl) return 0;
  let days = Number(daysEl.value) || 3;
  let travelers = Number(travelersEl.value) || 2;
  let driverCost = driverEl ? Number(driverEl.value) || 0 : 0;
  let needTransport = transportEl ? transportEl.value : 'no';
  let destination = document.getElementById('destination') ? document.getElementById('destination').value : "";
  let departure = document.getElementById('departure') ? document.getElementById('departure').value : "";
  let startDate = document.getElementById('startDate') ? document.getElementById('startDate').value : "";
  let destRates = {
    "Hunza": 3500,
    "Naran Kaghan": 2500,
    "Kashmir": 2800
  };
  let basePerDay = destRates[destination] || 2000;
  let routeKey = departure + "-" + destination;
   let routeCosts = {
    "Lahore-Hunza": 18000,
    "Lahore-Naran Kaghan": 9000,
    "Lahore-Kashmir": 10000,
    "Sialkot-Hunza": 17000,
    "Sialkot-Naran Kaghan": 8500,
    "Sialkot-Kashmir": 8000,
    "Islamabad-Hunza": 12000,
    "Islamabad-Naran Kaghan": 6000,
    "Islamabad-Kashmir": 7000
  };
  let routeCost = routeCosts[routeKey] || 8000;
  if (needTransport === 'no') routeCost = 0;
  let prefTotal = 0;
  let selectedPrefs = [];
  document.querySelectorAll('.pref:checked').forEach(function(p){
    prefTotal += Number(p.getAttribute('data-price')) || 0;
    selectedPrefs.push(p.value);
  });
  if (needTransport === 'no') driverCost = 0;
  let total = (basePerDay + prefTotal) * days * travelers + driverCost * days + routeCost;
  budgetEl.value = total;
  let show = document.getElementById('totalShow');
  if(show) show.innerHTML = "Total: Rs. " + total + " | " + travelers + " Travelers, " + days + " Days | " + departure + " → " + destination + " | Preferences: " + (selectedPrefs.join(", ") || "None");
  localStorage.setItem('myTrip', JSON.stringify({
    destination: destination, departure: departure, startDate: startDate,
    days: days, travelers: travelers, driverCost: driverCost, needTransport: needTransport,
    total: total, prefs: selectedPrefs
  }));
  return total;
}

function clearTrip() {
  localStorage.removeItem('myTrip');
  if(document.getElementById('destination')) document.getElementById('destination').value = "";
  if(document.getElementById('departure')) document.getElementById('departure').value = "";
  if(document.getElementById('startDate')) document.getElementById('startDate').value = "";
  if(document.getElementById('days')) document.getElementById('days').value = 3;
  if(document.getElementById('travelers')) document.getElementById('travelers').value = 2;
  if(document.getElementById('budget')) document.getElementById('budget').value = "";
  if(document.getElementById('driverSelect')) document.getElementById('driverSelect').value = "0";
  if(document.getElementById('needTransport')) document.getElementById('needTransport').value = "no";
  document.querySelectorAll('.pref').forEach(function(p){ p.checked = false; });
  let show = document.getElementById('totalShow');
  if(show) show.innerHTML = "Total Estimated Budget: Rs. 0";
  let results = document.getElementById('results');
  if(results) results.innerHTML = '<div class="empty-state"><div class="empty-icon">🧳</div><h3>No itinerary generated yet</h3><p>Fill in your travel details above to get started.</p></div>';
  alert("Previous trip cleared! Now create a new trip.");
}

// Initialize after DOM is loaded
document.addEventListener("DOMContentLoaded", function(){
  let saved = localStorage.getItem('myTrip');
  if(saved){
    try {
      let d = JSON.parse(saved);
      if(d.destination && document.getElementById('destination')) document.getElementById('destination').value = d.destination;
      if(d.departure && document.getElementById('departure')) document.getElementById('departure').value = d.departure;
      if(d.startDate && document.getElementById('startDate')) document.getElementById('startDate').value = d.startDate;
      if(document.getElementById('days')) document.getElementById('days').value = d.days;
      if(document.getElementById('travelers')) document.getElementById('travelers').value = d.travelers;
      if(d.driverCost !== undefined && document.getElementById('driverSelect')) document.getElementById('driverSelect').value = d.driverCost;
      if(d.needTransport && document.getElementById('needTransport')) document.getElementById('needTransport').value = d.needTransport;
      document.querySelectorAll('.pref').forEach(function(p){ if(d.prefs && d.prefs.includes(p.value)) p.checked = true; });
    } catch(e) {}
  }
  calculateBudget();
  ['days','travelers','destination','departure','startDate'].forEach(function(id){
    let el = document.getElementById(id);
    if(el) el.addEventListener('input', calculateBudget);
  });
  let driverEl = document.getElementById('driverSelect');
  if(driverEl) driverEl.addEventListener('change', calculateBudget);
  let transEl = document.getElementById('needTransport');
  if(transEl) transEl.addEventListener('change', calculateBudget);
  document.querySelectorAll('.pref').forEach(function(p){ p.addEventListener('change', calculateBudget); });

  // Travel form - Generate itinerary
  const travelForm = document.getElementById("travelForm");
  if(travelForm){
    travelForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const destination = document.getElementById("destination").value;
      const departure = document.getElementById("departure").value;
      const startDate = document.getElementById("startDate").value;
      const days = document.getElementById("days").value;
      const travelers = document.getElementById("travelers").value;
      const budget = calculateBudget();
      const driverSelect = document.getElementById("driverSelect");
      const driverText = driverSelect ? driverSelect.options[driverSelect.selectedIndex].text : "No Driver";
      const needTransport = document.getElementById("needTransport") ? document.getElementById("needTransport").value : "no";
      const interests = [];
      document.querySelectorAll('input[name="interest"]:checked').forEach((box) => { interests.push(box.value); });
      const results = document.getElementById("results");
      let daysNum = Number(days);
      let showInterests = interests.length > 0 ? interests : ["Adventure","Nature","Historical","Food","Shopping"];
      let perInterest = [];
      showInterests.forEach(function(interest){
        let list = (PLACES[destination] && PLACES[destination][interest]) ? PLACES[destination][interest] : [];
        perInterest.push(list.map(function(place){ return { interest: interest, name: place.name, img: place.img }; }));
      });
      let allPlaces = [];
      let maxLen = Math.max(...perInterest.map(function(a){ return a.length; }));
      for(let r = 0; r < maxLen; r++){
        for(let k = 0; k < perInterest.length; k++){
          if(perInterest[k][r]){ allPlaces.push(perInterest[k][r]); }
        }
      }
      let finalPlaces = allPlaces.slice(0, daysNum);
      let placesHTML = `<div class="day-card"><h3>📍 ${daysNum} Days Plan in ${destination} - ${showInterests.join(" + ")}</h3>`;
      finalPlaces.forEach(function(place, i){
        placesHTML += `<div class="activity"><img class="place-img" src="${place.img}" alt="${place.name}"><div class="activity-text"><strong>Day ${i+1} - ${place.interest} - ${place.name}</strong><p>Must visit place in ${destination}.</p></div></div>`;
      });
      placesHTML += `</div>`;
      results.innerHTML = `<div class="trip-summary"><h3>✈ ${departure} → ${destination}</h3><div class="trip-details"><span>📅 Date: ${startDate}</span><span>🕒 Days: ${days}</span><span>👥 Travelers: ${travelers}</span><span>💰 Budget: ${budget} PKR</span></div><p style="margin-top:15px;">Interests: ${interests.join(", ") || "All"} | Transport: ${needTransport} | Driver: ${driverText}</p></div>${placesHTML}<div class="budget-card"><h3>Budget Breakdown</h3><p>Total Budget: ${budget} PKR | Per Day: ${Math.round(budget / days)} PKR | Per Person: ${Math.round(budget / travelers)} PKR</p><p style="margin-top:8px; font-size:13px;">Driver: ${driverText}</p><button class="save-btn" onclick="saveTrip()">Save Itinerary</button>
<button onclick="goToBooking()" style="background:#25D366;color:#fff;padding:12px 20px;border:none;border-radius:8px;font-weight:bold;cursor:pointer;margin-left:10px">📱 Booking Now</button> </div>`;
      // FIXED: pehle #itinerary pe scroll karta tha jo ab plan-trip.html me nahi hai, ab #results pe karega
      const resBox = document.getElementById("results") || document.getElementById("itinerary");
      if(resBox) resBox.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Login form
  const loginForm = document.getElementById("loginForm");
  if(loginForm){
    loginForm.addEventListener("submit", async function(e) {
      e.preventDefault();
      const email = document.querySelector("#loginForm input[type='email']").value;
      const password = document.querySelector("#loginForm input[type='password']").value;
      try {
        const res = await fetch("login.php", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({email: email, password: password})
        });
        const data = await res.json();
        alert(data.message);
if (data.success) {
  localStorage.setItem('tripcraft_user', JSON.stringify(data.user));
  closeLogin();
}
      } catch(err) {
        alert("Could not connect to server! Please open via localhost.");
      }
    });
  }

  // Signup form - Connected to database
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", async function(e) {
      e.preventDefault();
      const nameInput = signupForm.querySelector("input[type='text']") || signupForm.querySelectorAll("input")[0];
      const emailInput = signupForm.querySelector("input[type='email']") || signupForm.querySelectorAll("input")[1];
      const passInput = signupForm.querySelector("input[type='password']") || signupForm.querySelectorAll("input")[2];
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const password = passInput ? passInput.value : "";
      if(!name || !email || !password){ alert("Please fill all fields!"); return; }
      try {
        const res = await fetch("signup.php", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({name: name, email: email, password: password})
        });
        const text = await res.text();
        const data = JSON.parse(text);
        alert(data.message);
        if (data.success){ signupForm.reset(); closeSignup(); }
      } catch(err) {
        alert("Could not connect to server! Please open via localhost. Error: " + err);
      }
    });
  }

  // Contact form - FIXED: Book Now wala msg + Thank You wala FULL box!
  const contactForm = document.getElementById("contactForm");
  if(contactForm){
    // Agar Book Now se aaye ho to msg pehle se bhar do!
    const params = new URLSearchParams(window.location.search);
    const bookMsg = params.get('msg');
    if(bookMsg){
        const box = contactForm.querySelector('textarea');
        if(box){
            box.value = decodeURIComponent(bookMsg);
            box.style.border = "2px solid #16865e";
            box.style.boxShadow = "0 0 25px rgba(22,134,94,0.55)";
        }
    }
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const nameInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const msgBox = contactForm.querySelector('textarea');
      const name = nameInput ? nameInput.value : "Friend";
      const email = emailInput ? emailInput.value : "";
      const message = msgBox ? msgBox.value : "";
      // Pura form hata ke Thank You dikha do!
      contactForm.innerHTML = `
        <div style="text-align:center; padding:20px 10px;">
            <div style="font-size:60px;">✅</div>
            <h3 style="color:#173e30; font-size:24px; font-weight:bold; margin:15px 0 10px;">Thank You, ${name}!</h3>
            <p style="color:#555; font-size:15px; line-height:1.6;">Your message has been sent successfully! 🎉<br>
            We have received your message from <b>${email}</b><br>
            Our team will contact you within <b>24 hours</b>.</p>
            <p style="background:#f2f7f4; padding:12px; border-radius:10px; margin-top:20px; font-size:14px; color:#173e30; text-align:left;"><b>Your Message:</b><br>${message}</p>
            <button onclick="window.location.reload()" style="margin-top:20px; padding:12px 25px; background:#16865e; color:white; border:none; border-radius:10px; font-weight:bold; cursor:pointer;">Send Another Message</button>
        </div>
      `;
    });
  }

});

// Modal controls
function openLogin() { document.getElementById("loginModal").style.display = "flex"; }
function closeLogin() { document.getElementById("loginModal").style.display = "none"; }
function openSignup() { document.getElementById("signupModal").style.display = "flex"; }
function closeSignup() { document.getElementById("signupModal").style.display = "none"; }
window.onclick = function(e) {
  const modal = document.getElementById("loginModal");
  if (e.target === modal) modal.style.display = "none";
  const signupModal = document.getElementById("signupModal");
  if (signupModal && e.target === signupModal) signupModal.style.display = "none";
}

// FAQ toggle
function toggleFaq(el) {
  const ans = el.nextElementSibling;
  if (ans.style.display === "none" || ans.style.display === "") { ans.style.display = "block"; } else { ans.style.display = "none"; }
}
async function saveTrip(){
  let user = JSON.parse(localStorage.getItem('tripcraft_user') || '{}');
  let data = {
    user_id: user.id || 0,
    email: user.email || 'guest@gmail.com',
    destination: document.getElementById("destination").value,
    departure: document.getElementById("departure").value,
    startDate: document.getElementById("startDate").value,
    days: document.getElementById("days").value,
    travelers: document.getElementById("travelers").value,
    budget: document.getElementById("budget").value,
    driver: document.getElementById("driverSelect") ? document.getElementById("driverSelect").value : '',
    needTransport: document.getElementById("needTransport") ? document.getElementById("needTransport").value : 'no',
    interests: []
  };
  document.querySelectorAll('input[name="interest"]:checked').forEach((box) => { data.interests.push(box.value); });
  let res = await fetch("save-trip.php", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  let result = await res.json();
  alert(result.message);
}
// Booking button -> Contact Us PAGE pe le jao - MULTI PAGE FIX! ENGLISH MESSAGE
function goToBooking(){
  let dest = document.getElementById("destination") ? document.getElementById("destination").value : "Hunza";
  let dep = document.getElementById("departure") ? document.getElementById("departure").value : "Lahore";
  let days = document.getElementById("days") ? document.getElementById("days").value : "3";
  let travelers = document.getElementById("travelers") ? document.getElementById("travelers").value : "2";
  let budget = document.getElementById("budget") ? document.getElementById("budget").value : "";
  let msg = "Hello! I want to BOOK a trip from " + dep + " to " + dest + ". Days: " + days + ", Travelers: " + travelers + ", Budget: " + budget + " PKR. Please contact me for booking confirmation. Thank you!";
  // Ab scroll nahi, DIRECT contact.html page kholega + msg leke jayega!
  window.location.href = "contact.html?msg=" + encodeURIComponent(msg);
}