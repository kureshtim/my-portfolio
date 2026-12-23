// Naya event: date: 'YYYY-MM-DD' lekhnus, order aafai milcha
const albums = [
  { title: 'Certificates', date: '9999', description: '', folder: 'assets/certificates/',
    photos: [
      { file: 'cert2.png', title: 'GGIMUN – Model United Nations',
        text: "I represented Switzerland at GGIMUN, organised by Golden Gate International College on March 13–14, 2022. Speaking for a country other than my own pushed me to research its position, listen to other delegates and put my points across clearly. I came away having learned a lot." },
      { file: 'cert1.png', title: 'Tech Fest 2022 – Coding for Progress',
        text: "Organised by the Interact Club of GGIC from February 13 to 19, 2022. This is where I learned the core fundamentals of Python. It gave me a starting point in programming that I am now building on as I work towards data science." },
    ] },
  { title: 'Secure Development Conference 2026', date: '2026-08-31', description: 'Participated in the 2 days (Aug 31 - Sep 1) Secure Developer Conference 2026 organized by Dev Community Nepal. I gained valuable insights into Version Control System with Copilot, Agentic AI, Cybersecurity, and the journey from code to company through industry experts. The conference also provided networking opportunities.', folder: 'assets/albums/sdc/',
    photos: ['sdc1.png', 'sdc2.png', 'sdc3.png', 'sdc4.png', 'sdc5.png', 'sdc6.png', 'sdc7.png'] },
  { title: 'Inclusive Sports Club', date: '2022-07-23', description: 'Volunteered as an Interact Club Of GGIC member at "Transofrming Nepal Through Sports,"organized by Inclusive Sports Club at Patan Durbar Square. A meaningful experience promoting inclusivity, equality, and the belief that disability is never a barrier to success.', folder: 'assets/albums/inclusive/',
    photos: ['inclusive1.png', 'inclusive2.png', 'inclusive3.png', 'inclusive4.png', 'inclusive5.png', 'inclusive6.png'] },
  { title: 'Dreams Science Expo 2022', date: '2022-06-17', description: 'Attended the Dream Science Expo 2022 at Nirvana School and College, in collaboration with the Leo Club of Kathmandu Dreams.', folder: 'assets/albums/nirvana/',
    photos: ['nirvana1.png', 'nirvana2.png', 'nirvana3.png', 'nirvana4.png', 'nirvana5.png', 'nirvana6.png', 'nirvana7.png'] },
  { title: 'Model United Nations', date: '2022-03-13', description: 'A memorable experience at GGIMUN, filled with learning, leadership, diplomacy and unforgettable moments. Grateful for the opportunity to be part of this journey!', folder: 'assets/albums/mun/',
    photos: ['mun1.png', 'mun2.png', 'mun3.png'] },
  { title: 'Interact Club Of GGIC', date: '2022-02-13', description: 'Proud to have been a member and Supporting IT officer of the Interact Club of GGIC. A journey of teamwork, learning and unforgettable memories..', folder: 'assets/albums/interact/',
    photos: ['interact1.png', 'interact2.png', 'interact3.png'] },
  { title: '', description: 'Memories', folder: 'assets/albums/memories/',
    photos: ['memories1.png', 'memories2.png', 'memories3.png', 'memories4.png'] },
];
// Naya date mathi; date nabhako (Memories) sabai bhanda tala
albums.sort((a, b) => (b.date || '0000').localeCompare(a.date || '0000'));

const viewer = document.getElementById('viewer');
albums.forEach(a => {
  const section = document.createElement('section');
  const h2 = document.createElement('h2');
  const p = document.createElement('p');
  const grid = document.createElement('div');
  h2.textContent = a.title;
  p.textContent = a.description;
  grid.className = 'gallery';
  grid.style.marginTop = '12px';
  a.photos.forEach((photo, i) => {
    const item = typeof photo === 'string' ? { file: photo } : photo;
    const card = document.createElement('button');
    const img = new Image();
    img.alt = item.title || a.title + ' ' + (i + 1);
    img.onerror = () => { img.onerror = null; img.src = 'assets/certificates/placeholder.svg'; };
    img.src = a.folder + item.file;
    card.append(img);
    if (item.title) {
      const name = document.createElement('b');
      name.textContent = item.title;
      name.style.display = 'block';
      card.append(name);
    }
    if (item.text) {
      const info = document.createElement('small');
      info.textContent = item.text;
      info.style.display = 'block';
      card.append(info);
    }
    card.onclick = () => {
      viewer.querySelector('img').src = img.src;
      viewer.querySelector('p').textContent = item.text || img.alt;
      viewer.showModal();
    };
    grid.append(card);
  });
  section.append(h2, p, grid);
  document.getElementById('albums').append(section);
});
viewer.querySelector('button').onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
