(function() {
                var d = document
                  , q = function(s) {
                    return d.querySelectorAll(s)
                };
                addEventListener('load', function() {
                    requestAnimationFrame(function() {
                        var loader=d.getElementById('load');
                        if(loader) loader.classList.add('go');
                        d.body.classList.add('ready');
                    })
                });
                var io = new IntersectionObserver(function(es) {
                    es.forEach(function(e) {
                        if (!e.isIntersecting)
                            return;
                        var t = e.target;
                        t.classList.add('in');
                        if (0) {
                            t.querySelectorAll('b').forEach(function(b) {
                                var n = +b.dataset.n
                                  , i = 0
                                  , s = setInterval(function() {
                                    b.textContent = ++i;
                                    if (i >= n)
                                        clearInterval(s)
                                }, 700 / n)
                            })
                        }
                        if (t.matches('.chips')) {
                            t.querySelectorAll('span').forEach(function(s, i) {
                                s.style.transitionDelay = i * 70 + 'ms'
                            })
                        }
                        io.unobserve(t)
                    })
                }
                ,{
                    threshold: .2
                });
                q('h2').forEach(function(h) {
                    h.innerHTML = h.textContent.split(' ').map(function(w, i) {
                        return '<span class="w"><i style="transition-delay:' + i * 90 + 'ms">' + w.replace('&', '&amp;') + '</i></span>'
                    }).join(' ')
                });
                q('.rv,.ev,.pw,.chips,.pc,.pf,.hi').forEach(function(e, i) {
                    io.observe(e)
                });
                var bar = d.getElementById('bar')
                  , glow = d.getElementById('glow');
                function sc() {
                    var h = d.documentElement
                      , y = scrollY
                      , m = h.scrollHeight - innerHeight;
                    bar.style.width = (y / m * 100) + '%';
                    // Journey map progress is driven independently by js/journey.js.
                }
                addEventListener('scroll', sc, {
                    passive: true
                });
                sc();
                function nb() {
                    d.body.classList.toggle('scrolled', scrollY > 40)
                }
                addEventListener('scroll', nb, {
                    passive: true
                });
                nb();
                var hw = d.querySelector('.hero .wrap');

                addEventListener('scroll', function() {
                    var y = scrollY;
                    if (y < innerHeight * 1.3) {
                        hw.style.transform = 'translateY(' + y * .22 + 'px)';
                        hw.style.opacity = Math.max(1 - y / (innerHeight * .8), 0)
                    }
                }, {
                    passive: true
                });
                q('.cta,.links a').forEach(function(a) {
                    a.addEventListener('pointermove', function(e) {
                        var r = a.getBoundingClientRect();
                        a.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .25 + 'px,' + (e.clientY - r.top - r.height / 2) * .35 + 'px)'
                    });
                    a.addEventListener('pointerleave', function() {
                        a.style.transform = ''
                    })
                });
                var cursorCfg = (window.SURYA_CONFIG || {}).cursor || {};
                if (glow && cursorCfg.enabled !== false && cursorCfg.glowEnabled !== false && !(cursorCfg.hideOnTouch && matchMedia('(pointer: coarse)').matches)) {
                    var glowX = -400, glowY = -400, targetX = -400, targetY = -400, glowFrame = 0;
                    var follow = Math.max(.04, Math.min(.5, Number(cursorCfg.followSpeed) || .16));
                    function animateGlow() {
                        glowFrame = 0;
                        glowX += (targetX - glowX) * follow;
                        glowY += (targetY - glowY) * follow;
                        glow.style.left = glowX + 'px';
                        glow.style.top = glowY + 'px';
                        if (Math.abs(targetX-glowX) > .5 || Math.abs(targetY-glowY) > .5) glowFrame = requestAnimationFrame(animateGlow);
                    }
                    addEventListener('pointermove', function(e) {
                        targetX = e.clientX; targetY = e.clientY;
                        if (!glowFrame) glowFrame = requestAnimationFrame(animateGlow);
                    }, { passive: true });
                } else if (glow) { glow.hidden = true; }
                q('.pc').forEach(function(c) {
                    c.addEventListener('pointermove', function(e) {
                        var r = c.getBoundingClientRect()
                          , x = (e.clientX - r.left) / r.width
                          , y = (e.clientY - r.top) / r.height;
                        c.style.transform = 'rotateY(' + (x - .5) * 14 + 'deg) rotateX(' + (.5 - y) * 14 + 'deg) translateZ(0)';
                        c.style.setProperty('--mx', x * 100 + '%');
                        c.style.setProperty('--my', y * 100 + '%')
                    });
                    c.addEventListener('pointerleave', function() {
                        c.style.transform = ''
                    })
                });
                function mk(el, v) {
                    el.innerHTML = '';
                    el.classList.add('roll');
                    el.setAttribute('role', 'img');
                    el.setAttribute('aria-label', v);
                    for (var i = 0; i < v.length; i++) {
                        var ch = v.charAt(i)
                          , w = d.createElement('span');
                        if (/\d/.test(ch)) {
                            w.className = 'dg';
                            w.setAttribute('data-v', ch);
                            var c = d.createElement('span');
                            c.className = 'col';
                            c.innerHTML = '0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9';
                            w.appendChild(c)
                        } else {
                            w.className = 'ch';
                            w.textContent = ch
                        }
                        el.appendChild(w)
                    }
                }
                function go(el, dl) {
                    var ds = el.querySelectorAll('.dg');
                    for (var i = 0; i < ds.length; i++) {
                        var c = ds[i].firstChild;
                        c.style.transitionDelay = (dl + i * 110) + 'ms';
                        c.style.transform = 'translateY(-' + ds[i].getAttribute('data-v') + 'em)'
                    }
                }
                q('[data-roll]').forEach(function(el) {
                    mk(el, el.getAttribute('data-roll'))
                });
                var rio = new IntersectionObserver(function(es) {
                    es.forEach(function(e) {
                        if (e.isIntersecting) {
                            go(e.target, e.target.closest('.hero') ? 1100 : 0);
                            rio.unobserve(e.target)
                        }
                    })
                }
                ,{
                    threshold: .5
                });
                q('[data-roll]').forEach(function(el) {
                    rio.observe(el)
                });
                var sio = new IntersectionObserver(function(es) {
                    es.forEach(function(e) {
                        if (e.isIntersecting) {
                            e.target.classList.add('in');
                            sio.unobserve(e.target)
                        }
                    })
                }
                ,{
                    threshold: .3
                });
                q('.steps').forEach(function(e) {
                    sio.observe(e)
                });

                var cio = new IntersectionObserver(function(es) {
                    es.forEach(function(e) {
                        if (!e.isIntersecting)
                            return;
                        var b = e.target
                          , n = +b.getAttribute('data-count')
                          , t0 = null;
                        cio.unobserve(b);
                        function st(t) {
                            if (t0 === null)
                                t0 = t;
                            var p = Math.min((t - t0) / 1800, 1)
                              , v = Math.round(n * (1 - Math.pow(1 - p, 3)));
                            b.textContent = v + (b.dataset.suffix || '');
                            if (p < 1)
                                requestAnimationFrame(st)
                        }
                        if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
                            b.textContent = n + (b.dataset.suffix || ''); + (b.dataset.suffix || '');
                        } else {
                            requestAnimationFrame(st)
                        }
                    })
                }
                ,{
                    threshold: .6
                });
                q('[data-count]').forEach(function(b) {
                    cio.observe(b)
                });
                var lb = d.getElementById('lb');
                q('.gi img,.pf img').forEach(function(im) {
                    im.addEventListener('click', function() {
                        lb.querySelector('img').src = im.src;
                        lb.classList.add('on')
                    })
                });
                lb.addEventListener('click', function() {
                    lb.classList.remove('on')
                });
                addEventListener('keydown', function(e) {
                    if (e.key === 'Escape')
                        lb.classList.remove('on')
                });
                var secs = ['about', 'story', 'skills', 'renders', 'work', 'hobbies', 'certs', 'contact'].map(function(i) {
                    return d.getElementById(i)
                })
                  , sec = d.getElementById('sec')
                  , secn = d.getElementById('secn')
                  , cur = -1;
                function gs(n) {
                    secn.textContent = '0' + n
                }
                var nl = d.querySelectorAll('nav a')
                  , amap = {
                    certs: 'hobbies'
                };
                function ss() {
                    var k = -1;
                    secs.forEach(function(s, i) {
                        if (s.getBoundingClientRect().top < innerHeight * .5)
                            k = i
                    });
                    sec.style.opacity = scrollY > innerHeight * .6 ? 1 : 0;
                    if (k >= 0 && k !== cur) {
                        cur = k;
                        gs(k + 1)
                    }
                    var id = k >= 0 ? secs[k].id : '';
                    id = amap[id] || id;
                    nl.forEach(function(a) {
                        a.classList.toggle('on', a.getAttribute('href') === '#' + id)
                    })
                }
                addEventListener('scroll', ss, {
                    passive: true
                });
                ss();
                var bn = d.querySelector('.bigname i');
                if (bn) {
                    var tx = bn.textContent;
                    bn.innerHTML = tx.split('').map(function(c, i) {
                        return '<span class="ch" style="--i:' + i + '">' + c + '</span>'
                    }).join('')
                }
                addEventListener('scroll', function() {
                    if (scrollY < innerHeight * 1.4)
                        d.querySelector('.hero').style.setProperty('--sy', scrollY + 'px')
                }, {
                    passive: true
                });

                (function() {
                    var hi = d.querySelector('.hero .hpa img')
                      , ph = d.querySelector('.ap')
                      , fc = d.querySelector('.flipc');
                    if (hi && ph) {
                        var im = d.createElement('img');
                        im.className = 'apimg';
                        im.alt = 'Portrait of Suryamuralidhar A L';
                        im.src = hi.src;
                        ph.appendChild(im)
                    }
                    if (!fc)
                        return;
                    function tg(e) {
                        if (e && e.target && e.target.closest && e.target.closest('a'))
                            return;
                        var f = fc.classList.toggle('flipped');
                        fc.setAttribute('aria-pressed', f ? 'true' : 'false');
                    }
                    fc.addEventListener('click', tg);
                    fc.addEventListener('keydown', function(e) {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            tg()
                        }
                    });
                }
                )();
                var hero = d.querySelector('.hero');
                hero.addEventListener('pointermove', function(e) {
                    var r = hero.getBoundingClientRect()
                      , x = (e.clientX - r.left) / r.width - .5
                      , y = (e.clientY - r.top) / r.height - .5;
                    hero.style.setProperty('--px', (x * 40).toFixed(1) + 'px');
                    hero.style.setProperty('--py', (y * 26).toFixed(1) + 'px')
                });
            }
            )();

(function() {
                var d = document
                  , rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
                if (!rm)
                    d.documentElement.classList.add('anim');
                d.querySelectorAll('.pillars li').forEach(function(l, i) {
                    l.style.setProperty('--p', i)
                });
                d.querySelectorAll('.cst div').forEach(function(c, k) {
                    c.style.setProperty('--k', k)
                });
                d.querySelectorAll('.lang li').forEach(function(c, k) {
                    c.style.setProperty('--l', k)
                });
                d.querySelectorAll('.crow').forEach(function(c, k) {
                    c.style.setProperty('--k', k)
                });
                function count(el) {
                    var t = el.textContent.trim();
                    if (!/^\d+$/.test(t))
                        return;
                    var n = +t
                      , w = t.length
                      , i = 0;
                    el.textContent = String(0).padStart(w, '0');
                    var iv = setInterval(function() {
                        i++;
                        el.textContent = String(i).padStart(w, '0');
                        if (i >= n)
                            clearInterval(iv)
                    }, Math.max(140, 650 / n))
                }
                var tiles = [].slice.call(d.querySelectorAll('.tk'));
                function layout(f) {
                    var j = 0;
                    tiles.forEach(function(t) {
                        var ok = f === 'all' || t.dataset.g === f;
                        t.classList.toggle('off', !ok);
                        t.classList.remove('show');
                        if (ok) {
                            t.style.setProperty('--j', j++);
                            void t.offsetWidth;
                            if (!rm)
                                t.classList.add('show')
                        }
                    })
                }
                d.querySelectorAll('.tabs button').forEach(function(b) {
                    b.addEventListener('click', function() {
                        d.querySelectorAll('.tabs button').forEach(function(x) {
                            var on = x === b;
                            x.classList.toggle('on', on);
                            x.setAttribute('aria-pressed', on ? 'true' : 'false')
                        });
                        layout(b.dataset.f)
                    })
                });
                var io = new IntersectionObserver(function(es) {
                    es.forEach(function(e) {
                        if (!e.isIntersecting)
                            return;
                        var t = e.target;
                        t.classList.add('a-in');
                        if (t.matches('.skx'))
                            layout('all');
                        if (!rm && t.matches('.clx'))
                            t.querySelectorAll('.cs2 b').forEach(count);
                        io.unobserve(t)
                    })
                }
                ,{
                    threshold: .2
                });
                d.querySelectorAll('.skx,.clx').forEach(function(e) {
                    io.observe(e)
                });
            }
            )();
