(() => {
  const dialog = document.getElementById('hobbyDialog');
  if (!dialog) return;
  const title = document.getElementById('hobbyDialogTitle');
  const body = document.getElementById('hobbyDialogBody');
  const media = document.getElementById('hobbyDialogMedia');
  const image = document.getElementById('hobbyDialogImage');
  const credit = document.getElementById('hobbyImageCredit');
  const close = dialog.querySelector('.hobby-dialog-close');
  const content = {
    ham: {
      title: 'Ham Radio · Amateur Radio', image: true,
      body: `<p>Ham radio, also known as amateur radio, is a way for licensed enthusiasts to communicate over radio frequencies, experiment with antennas and electronics, make long-distance contacts, and learn how wireless communication works. Operators can communicate locally or across countries and, when normal networks are disrupted, provide an additional channel for emergency communication.</p>
      <p>It is part science, part practical engineering and part community: operators learn radio procedure, propagation, antennas, equipment and responsible use of shared frequencies.</p>
      <div class="call-sign">VU36VU <span style="font-size:.65rem;letter-spacing:.08em">MY CALLSIGN</span></div>
      <div class="license-note"><strong>Does it require a licence in India?</strong><p>Yes. Under India's Telecommunications (Amateur Services) Rules, 2024, an Amateur Station Operator Certificate (ASOC) is required to install or operate an amateur station. The two categories are ASOC (General) and ASOC (Restricted); the certificate is issued after meeting the eligibility requirements and passing the prescribed examination. Operators must follow the frequency, power and operating conditions attached to their authorisation.</p><p>Official information: <a href="https://www.eservices.dot.gov.in/amateur-station-operator-certificate-asoc" target="_blank" rel="noopener noreferrer">Department of Telecommunications — ASOC</a> · <a href="https://egazette.gov.in/WriteReadData/2024/258404.pdf" target="_blank" rel="noopener noreferrer">Telecommunications (Amateur Services) Rules, 2024</a>.</p></div>`,
    },
    electronics: {
      title: 'DIY Electronics', image: false,
      body: `<p>I enjoy understanding how electronic systems work by building and testing practical projects — from small circuits and sensor interfaces to microcontroller-based devices.</p><p>The process is a mix of circuit design, soldering, firmware, debugging and learning from each iteration. It is a hands-on way to turn an idea into something that works.</p>`,
    },
    technology: {
      title: 'Exploring New Tech', image: false,
      body: `<p>I like exploring new technologies, software, devices and emerging workflows to understand what they can do and where they are genuinely useful.</p><p>That curiosity often crosses disciplines — from digital design and visualization to networking, automation and connected devices.</p>`,
    },
    photography: {
      title: 'Photography', image: false,
      body: `<p>Photography helps me slow down and pay attention to light, texture, form and small moments that are easy to overlook.</p><p>I especially enjoy observing wildlife and the natural world, looking for a frame that tells a quiet story.</p>`,
    }
  };
  function open(key, trigger) {
    const item = content[key]; if (!item) return;
    title.textContent = item.title;
    body.innerHTML = item.body;
    media.hidden = !item.image;
    if (item.image) {
      image.src = 'https://upload.wikimedia.org/wikipedia/commons/b/b6/VU3LWD.jpg';
      credit.innerHTML = 'Photo: Rrbhosale / Wikimedia Commons · <a href="https://commons.wikimedia.org/wiki/File:VU3LWD.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Illustrative amateur-radio station in India; not the portfolio owner.';
    } else { image.removeAttribute('src'); credit.textContent = ''; }
    dialog.returnFocus = trigger;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open','');
  }
  document.querySelectorAll('[data-hobby]').forEach(button => button.addEventListener('click', () => open(button.dataset.hobby, button)));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (dialog.returnFocus) dialog.returnFocus.focus(); });
})();
