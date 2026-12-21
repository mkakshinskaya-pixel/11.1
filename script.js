document.addEventListener('DOMContentLoaded', () => {

    // 1. PRELOADER
    const preloader = document.getElementById('preloader');
    if (preloader) {
        const waterEl = document.getElementById('preloaderWater');
        const pctEl = document.getElementById('preloaderPct');
        let targetProgress = 10;
        let displayedProgress = 0;
        let loadingFinished = document.readyState === 'complete';
        let fontsFinished = !document.fonts;
        const startedAt = performance.now();
        const minimumDisplayTime = 1150;
        let hiding = false;

        window.addEventListener('load', () => {
            loadingFinished = true;
            targetProgress = Math.max(targetProgress, 96);
        }, { once: true });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                fontsFinished = true;
                targetProgress = 100;
            }).catch(() => {
                fontsFinished = true;
                targetProgress = 100;
            });
        }
        if (loadingFinished) targetProgress = 96;

        let lastTime = 0;
        function animatePreloader(now) {
            const elapsed = now - startedAt;
            if (!loadingFinished) targetProgress = Math.min(88, 10 + elapsed * 0.013);
            else if (!fontsFinished) targetProgress = Math.max(targetProgress, 96);
            else targetProgress = 100;

            const delta = lastTime ? Math.min(40, now - lastTime) : 16;
            lastTime = now;
            const ease = 1 - Math.pow(0.91, delta / 16.67);
            displayedProgress += (targetProgress - displayedProgress) * ease;
            if (targetProgress === 100 && displayedProgress > 99.4) displayedProgress = 100;

            if (waterEl) waterEl.style.height = `${displayedProgress}%`;
            if (pctEl) pctEl.textContent = `${Math.round(displayedProgress)}%`;

            if (displayedProgress === 100 && elapsed >= minimumDisplayTime && !hiding) {
                hiding = true;
                setTimeout(() => {
                    preloader.classList.add('hidden');
                    setTimeout(() => preloader.remove(), 1000);
                }, 280);
                return;
            }
            if (!hiding) requestAnimationFrame(animatePreloader);
        }
        requestAnimationFrame(animatePreloader);

        window.setTimeout(() => {
            loadingFinished = true;
            fontsFinished = true;
            targetProgress = 100;
        }, 12000);
    }

    // 2. CUSTOM CURSOR
    const cursorStar = document.getElementById('cursorStar');
    let mouseX = 0, mouseY = 0, bubbleX = 0, bubbleY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX; mouseY = e.clientY;
    });

    function animateCursor() {
        if (cursorStar) {
            bubbleX += (mouseX - bubbleX) * 0.2;
            bubbleY += (mouseY - bubbleY) * 0.2;
            cursorStar.style.left = bubbleX + 'px';
            cursorStar.style.top = bubbleY + 'px';
        }
        requestAnimationFrame(animateCursor);
    }
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (cursorStar && !isTouchDevice) animateCursor();

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .achievement-card, .kanban-card, .tech-card, .showcase-card')) {
            cursorStar?.classList.add('hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('a, button, .achievement-card, .kanban-card, .tech-card, .showcase-card')) {
            cursorStar?.classList.remove('hover');
        }
    });

    // 3. NAVIGATION
    const nav = document.getElementById('mainNav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) nav.classList.add('is-scrolled');
            else nav.classList.remove('is-scrolled');
        });
    }

    // 3.1 БУРГЕР-МЕНЮ
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinks');
    if (nav && menuToggle && navLinksContainer) {
        function setMenuOpen(isOpen) {
            nav.classList.toggle('is-open', isOpen);
            document.body.classList.toggle('menu-open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
        }
        menuToggle.addEventListener('click', () => {
            setMenuOpen(!nav.classList.contains('is-open'));
        });
        navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });
        document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenuOpen(false); });
        window.addEventListener('resize', () => { if (window.innerWidth > 768) setMenuOpen(false); });
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    });

    // 4. AOS
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('aos-animate'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

    // 5. 3D TILT
    document.querySelectorAll('.tech-card').forEach(card => {
        let rafId = null;
        let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
        function loop() {
            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;
            card.style.transform = `translateY(${currentX * 8}px) rotateX(${-currentY * 6}deg) rotateY(${currentX * 6}deg)`;
            if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) rafId = requestAnimationFrame(loop);
            else rafId = null;
        }
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            targetX = (e.clientX - rect.left) / rect.width - 0.5;
            targetY = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            if (!rafId) rafId = requestAnimationFrame(loop);
        });
        card.addEventListener('mouseleave', () => {
            targetX = 0; targetY = 0;
            if (!rafId) rafId = requestAnimationFrame(loop);
        });
    });

    // 6. KANBAN
    const kanbanColumns = document.querySelectorAll('.kanban-column');
    const allKanbanCards = document.querySelectorAll('.kanban-card');
    let isFlying = false;

    function updateKanbanCounts() {
        document.querySelectorAll('.kanban-column').forEach(col => {
            const count = col.querySelectorAll('.kanban-card').length;
            const countEl = col.querySelector('.kanban-count');
            if (countEl) countEl.textContent = count;
        });
    }

    function nextColumnOf(col) {
        const t = col.dataset.column;
        const nextType = t === 'todo' ? 'progress' : t === 'progress' ? 'done' : 'todo';
        return document.querySelector(`.kanban-column[data-column="${nextType}"]`);
    }

    function moveCardToNextColumn(card) {
        if (isFlying) return;
        const currentColumn = card.closest('.kanban-column');
        const nextColumn = nextColumnOf(currentColumn);
        if (!nextColumn) return;
        isFlying = true;
        const rect = card.getBoundingClientRect();
        const targetRect = nextColumn.querySelector('.kanban-cards').getBoundingClientRect();
        const randomRotate = (Math.random() - 0.5) * 8;
        card.style.position = 'fixed';
        card.style.left = rect.left + 'px';
        card.style.top = rect.top + 'px';
        card.style.width = rect.width + 'px';
        card.style.height = rect.height + 'px';
        card.style.margin = '0';
        card.style.zIndex = '99999';
        card.style.pointerEvents = 'none';
        card.style.transition = 'none';
        card.style.transform = 'translate(0,0) scale(1) rotateZ(0deg)';
        requestAnimationFrame(() => {
            card.style.transition = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.7s ease';
            card.style.transform = `translate(${targetRect.left - rect.left}px, ${targetRect.top - rect.top}px) scale(0.92) rotateZ(${randomRotate}deg)`;
            card.style.opacity = '0.6';
        });
        setTimeout(() => {
            card.style.cssText = '';
            nextColumn.querySelector('.kanban-cards').appendChild(card);
            updateKanbanCounts();
            requestAnimationFrame(() => {
                card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
                setTimeout(() => { card.style.cssText = ''; isFlying = false; }, 360);
            });
        }, 720);
    }

    let draggedCard = null;
    allKanbanCards.forEach(card => {
        card.addEventListener('click', () => {
            if (card.dataset.justDragged === 'true') { card.dataset.justDragged = 'false'; return; }
            moveCardToNextColumn(card);
        });
        card.addEventListener('dragstart', (e) => {
            draggedCard = card;
            card.classList.add('dragging');
            card.dataset.justDragged = 'true';
            e.dataTransfer.effectAllowed = 'move';
            try { e.dataTransfer.setData('text/plain', card.dataset.task || 'task'); } catch (_) {}
        });
        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            draggedCard = null;
            document.querySelectorAll('.kanban-column.drag-over').forEach(c => c.classList.remove('drag-over'));
            setTimeout(() => { card.dataset.justDragged = 'false'; }, 50);
        });
    });

    kanbanColumns.forEach(col => {
        const cardsContainer = col.querySelector('.kanban-cards');
        col.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            col.classList.add('drag-over');
        });
        col.addEventListener('dragleave', (e) => {
            if (!col.contains(e.relatedTarget)) col.classList.remove('drag-over');
        });
        col.addEventListener('drop', (e) => {
            e.preventDefault();
            col.classList.remove('drag-over');
            if (draggedCard && cardsContainer) {
                cardsContainer.appendChild(draggedCard);
                updateKanbanCounts();
                draggedCard.classList.remove('dragging');
            }
        });
        if (cardsContainer) {
            cardsContainer.addEventListener('dragover', (e) => {
                e.preventDefault();
                if (!draggedCard) return;
                const after = getDragAfterElement(cardsContainer, e.clientY);
                if (after == null) cardsContainer.appendChild(draggedCard);
                else cardsContainer.insertBefore(draggedCard, after);
            });
        }
    });

    function getDragAfterElement(container, y) {
        const elements = [...container.querySelectorAll('.kanban-card:not(.dragging)')];
        return elements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) return { offset, element: child };
            return closest;
        }, { offset: Number.NEGATIVE_INFINITY }).element || null;
    }
    updateKanbanCounts();

    // 5.1 КАРУСЕЛЬ ДОСТИЖЕНИЙ
    const achCards = document.querySelectorAll('.achievement-card');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsWrap = document.getElementById('carouselDots');
    const viewport = document.getElementById('carouselViewport');
    let achIndex = 0;

    if (achCards.length && dotsWrap) {
        achCards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', 'Проект ' + (i + 1));
            dot.addEventListener('click', () => goToCard(i));
            dotsWrap.appendChild(dot);
        });
    }

    function renderCarousel() {
        const n = achCards.length;
        achCards.forEach((card, i) => {
            card.classList.remove('is-active', 'is-prev', 'is-next');
            if (i === achIndex) card.classList.add('is-active');
            else if (i === (achIndex - 1 + n) % n) card.classList.add('is-prev');
            else if (i === (achIndex + 1) % n) card.classList.add('is-next');
        });
        if (dotsWrap) [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === achIndex));
    }

    function goToCard(i) {
        achIndex = (i + achCards.length) % achCards.length;
        renderCarousel();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToCard(achIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToCard(achIndex + 1));

    if (viewport) {
        let swiping = false, swipePointer = null, swipeStartX = 0, swipeDx = 0;
        viewport.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse') return;
            swiping = true; swipePointer = e.pointerId; swipeStartX = e.clientX; swipeDx = 0;
        });
        viewport.addEventListener('pointermove', (e) => {
            if (!swiping || e.pointerId !== swipePointer) return;
            swipeDx = e.clientX - swipeStartX;
            const card = achCards[achIndex];
            if (!card) return;
            card.style.transition = 'none';
            card.style.transform = `translateX(${swipeDx * 0.55}px) rotate(${swipeDx * 0.012}deg)`;
            card.style.opacity = String(Math.max(0.55, 1 - Math.abs(swipeDx) / 600));
        });
        const endSwipe = (e) => {
            if (!swiping || e.pointerId !== swipePointer) return;
            swiping = false;
            const card = achCards[achIndex];
            if (card) {
                card.style.transition = 'none';
                card.style.transform = '';
                card.style.opacity = '';
                void card.offsetWidth;
                card.style.transition = '';
            }
            if (Math.abs(swipeDx) > 50) goToCard(achIndex + (swipeDx < 0 ? 1 : -1));
            swipeDx = 0;
        };
        viewport.addEventListener('pointerup', endSwipe);
        viewport.addEventListener('pointercancel', endSwipe);
    }

    const achSection = document.getElementById('achievements');
    if (achSection) {
        const achObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => { achSection.dataset.inView = entry.isIntersecting ? '1' : '0'; });
        }, { threshold: 0.3 });
        achObserver.observe(achSection);
        document.addEventListener('keydown', (e) => {
            if (achSection.dataset.inView !== '1') return;
            if (e.key === 'ArrowLeft') goToCard(achIndex - 1);
            if (e.key === 'ArrowRight') goToCard(achIndex + 1);
        });
    }
    renderCarousel();

    // 7. SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // 8. ВИЗИТКА
    const businessCard = document.getElementById('businessCard');
    if (businessCard) {
        const scene = businessCard.closest('.business-card-scene');
        let baseRotY = 0, targetBaseRotY = 0, rotX = 0, rotY = 0, isFlipped = false, raf = null;
        let isDragging = false, didDrag = false, suppressClick = false;
        let dragStartX = 0, dragStartY = 0, dragStartRot = 0, dragStartRotX = 0;
        let velocityY = 0, lastDragRot = 0, lastTime = 0;

        function nearestTarget(base, target) {
            let t = target;
            while (t - base > 180) t -= 360;
            while (base - t > 180) t += 360;
            return t;
        }
        function applyTransform() {
            businessCard.style.transform = `rotateX(${rotX}deg) rotateY(${baseRotY + rotY}deg)`;
        }
        function tick() {
            const diff = targetBaseRotY - baseRotY;
            if (Math.abs(diff) > 0.1) {
                baseRotY += diff * 0.12;
                applyTransform();
                raf = requestAnimationFrame(tick);
            } else {
                baseRotY = targetBaseRotY;
                applyTransform();
                raf = null;
            }
        }
        function startLoop() { if (!raf) raf = requestAnimationFrame(tick); }
        function flipToBack(front) {
            isFlipped = !front;
            targetBaseRotY = nearestTarget(baseRotY, isFlipped ? 180 : 0);
            startLoop();
        }

        businessCard.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) return;
            if (suppressClick || didDrag) { suppressClick = false; didDrag = false; return; }
            flipToBack(isFlipped);
        });

        if (scene) {
            scene.addEventListener('mousemove', (e) => {
                if (isDragging) return;
                const r = scene.getBoundingClientRect();
                const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
                const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
                rotY = nx * 10; rotX = -ny * 6;
                applyTransform();
            });
            scene.addEventListener('mouseleave', () => {
                if (isDragging) return;
                rotY = 0; rotX = 0; applyTransform();
            });
        }

        businessCard.addEventListener('pointerdown', (e) => {
            if (e.target.closest('a, button')) return;
            isDragging = true; didDrag = false;
            dragStartX = e.clientX; dragStartY = e.clientY;
            dragStartRot = baseRotY + rotY; dragStartRotX = rotX;
            lastDragRot = dragStartRot; velocityY = 0;
            lastTime = performance.now();
            businessCard.setPointerCapture(e.pointerId);
            businessCard.style.transition = 'none';
            businessCard.style.cursor = 'grabbing';
        });

        businessCard.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            if (Math.abs(dx) > 4 || Math.abs(dy) > 4) didDrag = true;
            const now = performance.now();
            const dt = Math.max(now - lastTime, 1);
            const newRotY = dragStartRot + dx * 0.6;
            velocityY = (newRotY - lastDragRot) / dt * 16;
            lastDragRot = newRotY; lastTime = now;
            baseRotY = newRotY;
            rotX = dragStartRotX + dy * 0.3;
            applyTransform();
        });

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            businessCard.style.cursor = 'pointer';
            if (didDrag) {
                let projected = baseRotY + velocityY * 8;
                projected = ((projected % 360) + 360) % 360;
                const distTo0 = Math.min(projected, 360 - projected);
                const distTo180 = Math.abs(projected - 180);
                const target = distTo180 < distTo0 ? 180 : 0;
                isFlipped = target === 180;
                targetBaseRotY = nearestTarget(baseRotY, target);
                startLoop();
                suppressClick = true;
            }
        }
        businessCard.addEventListener('pointerup', endDrag);
        businessCard.addEventListener('pointercancel', endDrag);
        applyTransform();
    }

    // 9. ЗВЁЗДНЫЙ ДЫМОК
    function spawnStarSmoke(x, y, intensity) {
        const COLORS = ['#ffe8a3', '#f5c26b', '#d49a3a', '#ffffff', '#00e5ff'];
        const count = intensity || 3;
        for (let i = 0; i < count; i++) {
            const el = document.createElement('span');
            el.className = 'star-smoke' + (Math.random() < 0.35 ? ' spark' : '');
            document.body.appendChild(el);
            const size = 3 + Math.random() * 6;
            const color = COLORS[(Math.random() * COLORS.length) | 0];
            const rise = 50 + Math.random() * 70;
            const drift = (Math.random() - 0.5) * 40;
            const duration = 900 + Math.random() * 700;
            const delay = Math.random() * 120;
            el.style.cssText = `
                left: ${x + (Math.random() - 0.5) * 14}px;
                top: ${y + (Math.random() - 0.5) * 10}px;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, ${color} 0%, ${color} 40%, transparent 70%);
                box-shadow: 0 0 ${size * 2.5}px ${color}, 0 0 ${size * 5}px ${color}55;
                --rise: ${rise}px;
                opacity: 0;
                animation: starSmokeRise ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms forwards;
            `;
            const startTime = performance.now();
            function flicker(now) {
                const t = (now - startTime) / duration;
                if (t >= 1) { el.remove(); return; }
                const flick = 0.6 + Math.sin(now * 0.02 + size * 7) * 0.4;
                el.style.filter = `brightness(${1 + flick * 0.6})`;
                el.style.transform = `translate(calc(-50% + ${drift * t}px), calc(-50% - ${rise * t}px)) scale(${0.3 + t * 1.1})`;
                requestAnimationFrame(flicker);
            }
            requestAnimationFrame(flicker);
        }
    }
    function attachStarSmoke(btn) {
        if (!btn) return;
        let lastSmoke = 0;
        btn.addEventListener('mousemove', (e) => {
            const now = performance.now();
            if (now - lastSmoke < 55) return;
            lastSmoke = now;
            spawnStarSmoke(e.clientX, e.clientY, 2);
        });
        btn.addEventListener('click', (e) => spawnStarSmoke(e.clientX, e.clientY, 10));
        btn.addEventListener('mouseleave', () => {
            const r = btn.getBoundingClientRect();
            spawnStarSmoke(r.left + r.width / 2, r.top + r.height / 2, 4);
        });
    }
    attachStarSmoke(document.getElementById('contactBtn'));
    attachStarSmoke(document.getElementById('heroBtn'));

    // 10. THREE.JS ФОН
    initThreeJS();
    function initThreeJS() {
        const canvas = document.getElementById('bg3d');
        if (!canvas || typeof THREE === 'undefined') return;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const bubbles = [];
        const bubbleGeometry = new THREE.SphereGeometry(1, 32, 32);
        const bubbleCount = window.innerWidth < 768 ? 15 : 40;

        for (let i = 0; i < bubbleCount; i++) {
            const material = new THREE.MeshPhysicalMaterial({
                color: 0x88ccdd, transparent: true, opacity: 0.3, roughness: 0.05, metalness: 0.1,
                transmission: 0.95, thickness: 0.8, clearcoat: 1, clearcoatRoughness: 0.1
            });
            const bubble = new THREE.Mesh(bubbleGeometry, material);
            bubble.position.x = (Math.random() - 0.5) * 35;
            bubble.position.y = (Math.random() - 0.5) * 35;
            bubble.position.z = (Math.random() - 0.5) * 20 - 5;
            const scale = Math.random() * 1.2 + 0.3;
            bubble.scale.set(scale, scale, scale);
            bubble.userData = {
                speed: Math.random() * 0.015 + 0.005,
                wobble: Math.random() * Math.PI * 2,
                wobbleSpeed: Math.random() * 0.02 + 0.01
            };
            scene.add(bubble);
            bubbles.push(bubble);
        }
        scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        const pointLight = new THREE.PointLight(0x4A90A4, 2, 100);
        pointLight.position.set(10, 10, 10);
        scene.add(pointLight);
        const pointLight2 = new THREE.PointLight(0xffffff, 1.5, 100);
        pointLight2.position.set(-10, -10, 5);
        scene.add(pointLight2);
        camera.position.z = 12;
        camera.position.y = 2;
        let scrollY = 0;
        window.addEventListener('scroll', () => { scrollY = window.scrollY; });

        function animate() {
            requestAnimationFrame(animate);
            bubbles.forEach(bubble => {
                bubble.position.y += bubble.userData.speed;
                bubble.userData.wobble += bubble.userData.wobbleSpeed;
                bubble.position.x += Math.sin(bubble.userData.wobble) * 0.015;
                if (bubble.position.y > 20) {
                    bubble.position.y = -20;
                    bubble.position.x = (Math.random() - 0.5) * 35;
                }
            });
            camera.position.y = 2 - (scrollY * 0.002);
            camera.position.x = (mouseX / window.innerWidth - 0.5) * 3;
            camera.lookAt(0, -scrollY * 0.002, 0);
            renderer.render(scene, camera);
        }
        animate();
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // 11. 2D ПУЗЫРИ
    document.querySelectorAll('.glass-bubble').forEach(bubble => {
        bubble.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const bubbleCenterX = rect.left + rect.width / 2;
            const bubbleCenterY = rect.top + rect.height / 2;
            const deltaX = bubbleCenterX - e.clientX;
            const deltaY = bubbleCenterY - e.clientY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const force = 900;
            const moveX = (deltaX / distance) * force;
            const moveY = (deltaY / distance) * force;
            this.style.transform = `translate(${moveX}px, ${moveY}px) scale(0.3)`;
            this.classList.add('pop-away');
        });
    });

    // 12. БУТЫЛОЧНАЯ ПОЧТА — Web3Forms + анимация свитка
    const feedbackForm = document.getElementById('feedbackForm');
    const bottleStatus = document.getElementById('bottleStatus');
    const bottleSceneEl = document.getElementById('bottleScene');
    const bottleSubmit = document.getElementById('bottleSubmit');
    const bottleCanvas = document.getElementById('bottle3d');
    // Вставьте сюда Access Key из Web3Forms → Dashboard → ваш Form.
    const WEB3FORMS_ACCESS_KEY = '805ba388-d29a-4d10-b2e5-dc64fa56219b';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (feedbackForm) {
        const nameInput = document.getElementById('fbName');
        const emailInput = document.getElementById('fbEmail');
        const messageInput = document.getElementById('fbMessage');

        function setStatus(text, type) {
            if (!bottleStatus) return;
            bottleStatus.textContent = text;
            bottleStatus.classList.remove('is-success', 'is-error');
            if (type) bottleStatus.classList.add(type);
        }
        // Показывает или скрывает сообщение об ошибке под конкретным полем.
        function markInvalid(input, invalid, message = '') {
            if (!input) return;

            input.classList.toggle('is-invalid', invalid);
            input.setAttribute('aria-invalid', String(invalid));

            const errorElement = document.getElementById(input.id + 'Error');
            if (errorElement) {
                errorElement.textContent = invalid ? message : '';
                errorElement.classList.toggle('visible', invalid);
            }
        }

        // Проверка одного поля.
        function validateField(input) {
            if (!input) return false;

            const value = input.value.trim();
            let error = '';

            if (input === nameInput && !value) {
                error = 'Пожалуйста, введите ваше имя.';
            }

            if (input === emailInput) {
                const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) error = 'Пожалуйста, введите email.';
                else if (!emailRe.test(value)) error = 'Введите корректный email.';
            }

            if (input === messageInput) {
                if (!value) error = 'Пожалуйста, напишите сообщение.';
                else if (value.length < 5) error = 'Сообщение должно содержать минимум 5 символов.';
            }

            markInvalid(input, Boolean(error), error);
            return !error;
        }

        // Проверка всей формы перед отправкой.
        function validateForm() {
            const nameValid = validateField(nameInput);
            const emailValid = validateField(emailInput);
            const messageValid = validateField(messageInput);
            return nameValid && emailValid && messageValid;
        }

        // Повторная проверка поля при вводе и при уходе из него.
        [nameInput, emailInput, messageInput].forEach(input => {
            if (!input) return;
            input.addEventListener('input', () => validateField(input));
            input.addEventListener('blur', () => validateField(input));
        });

                    let paperCanvas = null;
        let flightCanvas = null;
        let activeFlight = null;
        let paperFrame = 0;
        let paperAnimationToken = 0;

        function createPaperCanvas() {
            if (paperCanvas) paperCanvas.remove();
            paperCanvas = document.createElement('canvas');
            paperCanvas.className = 'paper-roll-canvas';
            paperCanvas.setAttribute('aria-hidden', 'true');
            feedbackForm.appendChild(paperCanvas);
            return paperCanvas;
        }

        function drawRollingPaper(ctx, width, height, progress) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            const radius = 7 + 13 * Math.sqrt(Math.max(.001, progress));
            const rollX = -radius + progress * width;
            const sheetStart = Math.max(0, Math.min(width, rollX + radius * .78));

            // Only the still-flat part is painted: the area behind the roll is already wound away.
            if (sheetStart < width) {
                const paper = ctx.createLinearGradient(sheetStart, 0, width, height);
                paper.addColorStop(0, '#fbf4e3');
                paper.addColorStop(.48, '#f0dfb8');
                paper.addColorStop(1, '#e4c996');
                ctx.fillStyle = paper;
                ctx.fillRect(sheetStart, 0, width - sheetStart, height);
                ctx.save();
                ctx.globalAlpha = .12;
                for (let y = 5; y < height; y += 9) {
                    ctx.strokeStyle = y % 2 ? '#9a7441' : '#fff9e9';
                    ctx.lineWidth = .55;
                    ctx.beginPath(); ctx.moveTo(sheetStart, y); ctx.lineTo(width, y); ctx.stroke();
                }
                ctx.restore();
                ctx.strokeStyle = 'rgba(120,85,45,.34)';
                ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(sheetStart, 1); ctx.lineTo(width - 1, 1); ctx.lineTo(width - 1, height - 1); ctx.lineTo(sheetStart, height - 1); ctx.stroke();
                const sheet = ctx.createLinearGradient(sheetStart, 0, sheetStart + 34, 0);
                sheet.addColorStop(0, 'rgba(95,63,29,.26)');
                sheet.addColorStop(.28, 'rgba(255,249,230,.38)');
                sheet.addColorStop(1, 'rgba(255,255,255,0)');
                ctx.fillStyle = sheet;
                ctx.fillRect(sheetStart, 0, Math.min(34, width - sheetStart), height);
            }

            // Shadow cast by the rounded, continuously advancing paper cylinder.
            ctx.save();
            ctx.filter = 'blur(8px)';
            ctx.fillStyle = 'rgba(39,25,10,.34)';
            ctx.beginPath();
            ctx.ellipse(rollX + 2, height * .53, radius * 1.25, height * .47, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Rolled body: rounded profile, layered highlights and paper-thickness lines.
            const body = ctx.createLinearGradient(rollX - radius, 0, rollX + radius, 0);
            body.addColorStop(0, '#9d7846');
            body.addColorStop(.16, '#d6bd8b');
            body.addColorStop(.34, '#fff3d4');
            body.addColorStop(.55, '#e7d2a4');
            body.addColorStop(.78, '#b8955f');
            body.addColorStop(1, '#80603a');
            ctx.fillStyle = body;
            ctx.beginPath();
            ctx.moveTo(rollX, 1);
            ctx.bezierCurveTo(rollX + radius * 1.05, 1, rollX + radius, height * .08, rollX + radius, height * .2);
            ctx.lineTo(rollX + radius, height * .8);
            ctx.bezierCurveTo(rollX + radius, height * .93, rollX + radius * 1.05, height - 1, rollX, height - 1);
            ctx.bezierCurveTo(rollX - radius * 1.05, height - 1, rollX - radius, height * .93, rollX - radius, height * .8);
            ctx.lineTo(rollX - radius, height * .2);
            ctx.bezierCurveTo(rollX - radius, height * .08, rollX - radius * 1.05, 1, rollX, 1);
            ctx.closePath(); ctx.fill();

            ctx.save();
            ctx.globalAlpha = .55;
            ctx.strokeStyle = '#fff8e4'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(rollX - radius * .35, 5); ctx.bezierCurveTo(rollX - radius * .9, height * .3, rollX - radius * .9, height * .7, rollX - radius * .35, height - 5); ctx.stroke();
            ctx.strokeStyle = 'rgba(105,72,35,.55)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(rollX + radius * .52, 5); ctx.bezierCurveTo(rollX + radius * .9, height * .3, rollX + radius * .9, height * .7, rollX + radius * .52, height - 5); ctx.stroke();
            ctx.restore();

            // Spiral cross-sections at both ends make the layered paper coil legible.
            ctx.save();
            [Math.max(3, radius * .58), height - Math.max(3, radius * .58)].forEach(capY => {
                ctx.fillStyle = '#d7bd89';
                ctx.beginPath(); ctx.ellipse(rollX, capY, Math.max(2, radius * .82), Math.max(1.5, radius * .42), 0, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = 'rgba(111,77,39,.72)'; ctx.lineWidth = 1.15;
                ctx.beginPath(); ctx.ellipse(rollX, capY, Math.max(1.5, radius * .58), Math.max(1, radius * .29), 0, 0, Math.PI * 2); ctx.stroke();
                ctx.strokeStyle = 'rgba(255,249,226,.92)'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.ellipse(rollX, capY, Math.max(1, radius * .32), Math.max(.8, radius * .16), 0, 0, Math.PI * 2); ctx.stroke();
            });
            ctx.restore();

            // Soft contact highlight where the sheet bends around the cylinder.
            const glint = ctx.createLinearGradient(rollX + radius * .4, 0, rollX + radius * 1.1, 0);
            glint.addColorStop(0, 'rgba(255,250,226,.55)');
            glint.addColorStop(1, 'rgba(255,250,226,0)');
            ctx.fillStyle = glint;
            ctx.fillRect(rollX + radius * .35, 2, radius * .8, height - 4);
        }

        function playPaperRollAnimation() {
            return new Promise(resolve => {
                if (!feedbackForm || !bottleSceneEl) { resolve(); return; }
                const token = ++paperAnimationToken;
                const formRect = feedbackForm.getBoundingClientRect();
                const canvas = createPaperCanvas();
                const ctx = canvas.getContext('2d');
                if (!ctx) { canvas.remove(); paperCanvas = null; resolve(); return; }

                const width = formRect.width;
                const height = formRect.height;
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
                feedbackForm.classList.add('is-paper-animating');

                const startTime = performance.now();
                const rollDuration = reduceMotion ? 250 : 2450;
                const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

                function frame(now) {
                    if (token !== paperAnimationToken) return;
                    const t = Math.min(1, (now - startTime) / rollDuration);
                    // A gentle ease-in/out, with no phase change or discontinuity in the roll.
                    drawRollingPaper(ctx, width, height, ease(t));
                    if (t < 1) {
                        paperFrame = requestAnimationFrame(frame);
                        return;
                    }

                    // Вырезаем именно свернувшийся участок исходного листа.
                    // Он становится отдельным летящим canvas, поэтому в полёте нет подмены объекта.
                    drawRollingPaper(ctx, width, height, 1);
                    const radius = 20;
                    const rollX = width - radius;
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);
                    const cropWidth = radius * 2.6;
                    const sourceX = Math.max(0, Math.round((rollX - cropWidth / 2) * dpr));
                    const sourceWidth = Math.min(Math.round(cropWidth * dpr), canvas.width - sourceX);
                    const sourceHeight = canvas.height;

                    flightCanvas = document.createElement('canvas');
                    flightCanvas.className = 'paper-flight-canvas';
                    flightCanvas.setAttribute('aria-hidden', 'true');
                    const flightWidth = 46;
                    const flightHeight = 126;
                    flightCanvas.width = Math.round(flightWidth * dpr);
                    flightCanvas.height = Math.round(flightHeight * dpr);
                    const flightCtx = flightCanvas.getContext('2d');
                    if (!flightCtx) {
                        canvas.remove();
                        paperCanvas = null;
                        feedbackForm.classList.remove('is-paper-animating');
                        resolve();
                        return;
                    }
                    flightCtx.drawImage(canvas, sourceX, 0, sourceWidth, sourceHeight,
                        0, 0, flightCanvas.width, flightCanvas.height);
                    canvas.remove();
                    paperCanvas = null;

                    const bottleRect = bottleCanvas ? bottleCanvas.getBoundingClientRect() : bottleSceneEl.getBoundingClientRect();
                    // Рулон стартует ровно там, где он сформировался на краю пергамента.
                    const startX = formRect.left + rollX;
                    const startY = formRect.top + height * 0.5;
                    // Центр отверстия горлышка. Сначала свиток остановится выше него,
                    // так, чтобы весь рулон оставался снаружи и не перекрывал стекло.
                    const targetX = bottleRect.left + bottleRect.width * 0.5;
                    const entryY = bottleRect.top + bottleRect.height * (window.innerWidth <= 900 ? 0.23 : 0.18);
                    const hoverY = entryY - flightHeight * 0.5 - (window.innerWidth <= 900 ? 18 : 30);
                    const dx = targetX - startX;
                    const dy = hoverY - startY;

                    flightCanvas.style.position = 'fixed';
                    flightCanvas.style.left = startX + 'px';
                    flightCanvas.style.top = startY + 'px';
                    flightCanvas.style.width = flightWidth + 'px';
                    flightCanvas.style.height = flightHeight + 'px';
                    flightCanvas.style.margin = '0';
                    flightCanvas.style.zIndex = '99999';
                    flightCanvas.style.pointerEvents = 'none';
                    flightCanvas.style.transformOrigin = '50% 50%';
                    flightCanvas.style.filter = 'drop-shadow(0 10px 9px rgba(25,18,8,.28))';
                    document.body.appendChild(flightCanvas);

                    const previousBottleCanvasPosition = bottleCanvas ? bottleCanvas.style.position : '';
                    const previousBottleCanvasZIndex = bottleCanvas ? bottleCanvas.style.zIndex : '';
                    const finishFlight = () => {
                        if (token !== paperAnimationToken) return;
                        if (activeFlight) { activeFlight.cancel(); activeFlight = null; }
                        if (flightCanvas) { flightCanvas.remove(); flightCanvas = null; }
                        if (bottleCanvas) {
                            bottleCanvas.style.position = previousBottleCanvasPosition;
                            bottleCanvas.style.zIndex = previousBottleCanvasZIndex;
                        }
                        bottleSceneEl.classList.add('is-shaking');
                        window.setTimeout(() => bottleSceneEl.classList.remove('is-shaking'), 720);
                        if (typeof window.__bottleRevealMessage === 'function') window.__bottleRevealMessage();
                        feedbackForm.classList.remove('is-paper-animating');
                        resolve();
                    };

                    const keyframe = (x, y, sx, sy, rotate, skew, opacity = 1) => ({
                        opacity,
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${sx}, ${sy}) rotate(${rotate}deg) skewX(${skew}deg)`
                    });

                    // Плавная дуга к горлышку с постепенным выравниванием по вертикали.
                    const isNarrow = window.innerWidth <= 900;
                    const lift = isNarrow ? 28 : 54;
                    const approach = flightCanvas.animate([
                        keyframe(0, 0, .92, .92, -7, -1),
                        { ...keyframe(dx * .22, dy * .22 - lift, .98, .96, 3, 1), offset: .24 },
                        { ...keyframe(dx * .52, dy * .52 - lift * 1.15, .84, .98, 6, -2), offset: .52 },
                        { ...keyframe(dx * .82, dy * .82 - lift * .42, .62, .94, 3, 1), offset: .82 },
                        keyframe(dx, dy, .40, .88, 0, 0)
                    ], {
                        duration: reduceMotion ? 250 : (isNarrow ? 1350 : 1550),
                        easing: 'cubic-bezier(.22,.68,.18,1)',
                        fill: 'forwards'
                    });
                    activeFlight = approach;

                    approach.onfinish = () => {
                        if (token !== paperAnimationToken) return;
                        // Коротко зависает НАД горлышком: нижний край рулона не касается бутылки.
                        const hoverTransform = keyframe(dx, dy, .40, .88, 0, 0);
                        const hover = flightCanvas.animate(
                            [hoverTransform, hoverTransform],
                            { duration: reduceMotion ? 0 : 240, easing: 'linear', fill: 'forwards' }
                        );
                        activeFlight = hover;

                        hover.onfinish = () => {
                            if (token !== paperAnimationToken) return;
                            // Переводим рулон из fixed-координат в координаты сцены,
                            // чтобы он оказался между задним и передним слоями прозрачной бутылки.
                            const sceneRect = bottleSceneEl.getBoundingClientRect();
                            if (bottleCanvas) {
                                bottleCanvas.style.position = 'relative';
                                bottleCanvas.style.zIndex = '2';
                            }
                            flightCanvas.style.position = 'absolute';
                            flightCanvas.style.left = (targetX - sceneRect.left) + 'px';
                            flightCanvas.style.top = (hoverY - sceneRect.top) + 'px';
                            flightCanvas.style.zIndex = '1';
                            flightCanvas.style.transform = 'translate(-50%, -50%)';
                            flightCanvas.style.filter = 'drop-shadow(0 5px 5px rgba(25,18,8,.18))';
                            bottleSceneEl.appendChild(flightCanvas);

                            // Сначала свиток проходит отверстие, затем падает глубже в корпус.
                            const entryOffset = entryY - hoverY;
                            const dropDistance = Math.min(190, bottleRect.height * .43);
                            const insertion = flightCanvas.animate([
                                keyframe(0, 0, .40, .88, 0, 0, 1),
                                keyframe(0, entryOffset * .72, .35, .76, 0, 0, 1),
                                keyframe(0, entryOffset + dropDistance * .28, .29, .64, 0, 0, .98),
                                keyframe(2, entryOffset + dropDistance * .68, .20, .46, -1, 0, .88),
                                keyframe(-1, entryOffset + dropDistance, .10, .25, 1, 0, 0)
                            ], {
                                duration: reduceMotion ? 180 : 900,
                                easing: 'cubic-bezier(.32,.02,.62,1)',
                                fill: 'forwards'
                            });
                            activeFlight = insertion;
                            insertion.onfinish = finishFlight;
                        };
                    };
                }
                paperFrame = requestAnimationFrame(frame);
            });
        }

        function restoreForm() {
            cancelAnimationFrame(paperFrame);
            paperAnimationToken++;
            if (activeFlight) { activeFlight.cancel(); activeFlight = null; }
            if (flightCanvas) { flightCanvas.remove(); flightCanvas = null; }
            if (paperCanvas) { paperCanvas.remove(); paperCanvas = null; }
            feedbackForm.classList.remove('is-paper-animating');
        }

        feedbackForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!validateForm()) {
                setStatus('Проверьте поля - море не примет недописанное послание.', 'is-error');
                return;
            }
            const originalText = bottleSubmit.querySelector('.bottle-submit-text')?.textContent || 'Отправить';
            bottleSubmit.disabled = true;
            const txt = bottleSubmit.querySelector('.bottle-submit-text');
            if (txt) txt.textContent = 'Бросаем в воду…';
            setStatus('Закупориваем бутылку…', null);

            try {
                if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'ВСТАВЬТЕ_СЮДА_WEB3FORMS_ACCESS_KEY') {
                    throw new Error('Добавьте Access Key Web3Forms в script.js');
                }

                const formData = new FormData(feedbackForm);
                const payload = Object.fromEntries(formData.entries());
                payload.access_key = WEB3FORMS_ACCESS_KEY;
                payload.subject = 'Новое сообщение с сайта Марии';

                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                const result = await response.json();
                if (!response.ok || !result.success) {
                    throw new Error(result.message || `Ошибка Web3Forms (HTTP ${response.status})`);
                }

                // Анимация запускается только после подтверждённой отправки.
                await playPaperRollAnimation();
                setStatus('Бутылка брошена в море! Я отвечу, как только поймаю её.', 'is-success');
                feedbackForm.reset();
                [nameInput, emailInput, messageInput].forEach(input => markInvalid(input, false));

                setTimeout(() => {
                    restoreForm();
                    bottleSubmit.disabled = false;
                    if (txt) txt.textContent = originalText;
                }, 2200);
            } catch (err) {
                console.error('Web3Forms submit error:', err);
                const reason = err?.message ? ` (${err.message})` : '';
                setStatus(`Не удалось отправить сообщение${reason}. Попробуйте ещё раз или напишите на почту.`, 'is-error');
                restoreForm();
                bottleSubmit.disabled = false;
                if (txt) txt.textContent = originalText;
            }
        });
    }

    // 12.1 РЕАЛИСТИЧНАЯ 3D-БУТЫЛКА (Three.js)
   
        /* 14. РЕАЛИСТИЧНАЯ 3D-БУТЫЛКА (без transmission — всегда видимая) */
       // 12.1 3D-БУТЫЛКА — стабильное прозрачное стекло (без envMap/transmission)
    (function initBottle3D() {
        const canvas = document.getElementById('bottle3d');
        if (!canvas || typeof THREE === 'undefined') return;
        const parent = canvas.parentElement;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;

        // --- Свет ---
        scene.add(new THREE.AmbientLight(0xd6f2fb, 0.9));
        const key = new THREE.DirectionalLight(0xffffff, 2.0); key.position.set(5, 8, 6); scene.add(key);
        const rim = new THREE.DirectionalLight(0x9ff3ff, 1.8); rim.position.set(-6, 4, -4); scene.add(rim);
        const fill = new THREE.PointLight(0x00e5ff, 1.2, 25); fill.position.set(0, -1, 5); scene.add(fill);
        const warm = new THREE.PointLight(0xffe0a0, 0.9, 20); warm.position.set(2, 5, 3); scene.add(warm);

        const group = new THREE.Group();
        scene.add(group);

        // --- Плавный профиль бутылки ---
        const profile = [
            [0.00, -2.00],
            [0.56, -2.00],
            [0.72, -1.94],
            [0.80, -1.78],
            [0.84, -1.45],
            [0.84, -0.50],
            [0.82,  0.05],
            [0.78,  0.42],
            [0.68,  0.82],
            [0.50,  1.18],
            [0.34,  1.46],
            [0.28,  1.66],
            [0.27,  1.84],
            [0.29,  1.94],
            [0.29,  2.02],
            [0.00,  2.02]
        ];
        const pts = profile.map(p => new THREE.Vector2(p[0], p[1]));
        const lathe = new THREE.LatheGeometry(pts, 96);

        // --- Стекло: Phong с бликами, без envMap ---
        const glassMat = new THREE.MeshPhongMaterial({
            color: 0xbfeef8,
            specular: 0xffffff,
            shininess: 140,
            transparent: true,
            opacity: 0.32,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        const glass = new THREE.Mesh(lathe, glassMat);
        glass.renderOrder = 2;
        group.add(glass);

        // Внутренний слой — лёгкая «толщина»
        const innerMat = new THREE.MeshPhongMaterial({
            color: 0xe6fbff,
            specular: 0xffffff,
            shininess: 100,
            transparent: true,
            opacity: 0.14,
            depthWrite: false,
            side: THREE.BackSide
        });
        const inner = new THREE.Mesh(lathe, innerMat);
        inner.scale.set(0.94, 0.985, 0.94);
        inner.renderOrder = 1;
        group.add(inner);

        // --- Тонкие контуры по бокам ---
        const edgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 });
        const edgePts = pts.slice(1, -1).map(p => new THREE.Vector3(p.x, p.y, 0));
        const eL = new THREE.Line(new THREE.BufferGeometry().setFromPoints(edgePts), edgeMat);
        eL.position.x = 0.001; group.add(eL);
        const eR = eL.clone(); eR.scale.x = -1; group.add(eR);

        // --- Пробка ---
        const cork = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.29, 0.30, 32),
            new THREE.MeshStandardMaterial({ color: 0xb98a55, roughness: 0.95 })
        );
        cork.position.y = 2.12;
        group.add(cork);
        const corkTop = new THREE.Mesh(
            new THREE.CylinderGeometry(0.29, 0.26, 0.06, 32),
            new THREE.MeshStandardMaterial({ color: 0x8a6234, roughness: 1 })
        );
        corkTop.position.y = 2.30;
        group.add(corkTop);

        // --- Верёвка ---
        const ropeMat = new THREE.MeshStandardMaterial({ color: 0xcdb27a, roughness: 0.95 });
        [1.72, 1.77].forEach((y, i) => {
            const rope = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.03, 10, 48), ropeMat);
            rope.rotation.x = Math.PI / 2;
            rope.position.y = y;
            rope.rotation.z = i * 0.5;
            group.add(rope);
        });

        // --- Свиток внутри ---
        const scroll = new THREE.Mesh(
            new THREE.CylinderGeometry(0.17, 0.17, 1.15, 24, 1, true),
            new THREE.MeshStandardMaterial({ color: 0xf7edd4, roughness: 0.95, side: THREE.DoubleSide })
        );
        scroll.position.set(0.05, -0.75, 0);
        scroll.rotation.z = 0.12;
        group.add(scroll);

        const band = new THREE.Mesh(
            new THREE.TorusGeometry(0.175, 0.011, 6, 24),
            new THREE.MeshStandardMaterial({ color: 0xb42b22, roughness: 0.9 })
        );
        band.rotation.x = Math.PI / 2;
        band.position.set(0.05, -0.75, 0);
        group.add(band);

        // --- Вода ---
        const water = new THREE.Mesh(
            new THREE.CylinderGeometry(0.76, 0.78, 0.95, 64, 1, true),
            new THREE.MeshPhongMaterial({
                color: 0x35b3d5, specular: 0xffffff, shininess: 80,
                transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide
            })
        );
        water.position.y = -1.48;
        water.renderOrder = 3;
        group.add(water);

        const waterTop = new THREE.Mesh(
            new THREE.CircleGeometry(0.76, 64),
            new THREE.MeshBasicMaterial({ color: 0x8fe6f7, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
        );
        waterTop.rotation.x = -Math.PI / 2;
        waterTop.position.y = -1.0;
        waterTop.renderOrder = 3;
        group.add(waterTop);

        // --- Пустая бутылка: вода и послание появятся только после отправки формы ---
        scroll.visible = false;
        band.visible = false;
        water.visible = false;
        waterTop.visible = false;

        let msgAnim = null;
        window.__bottleRevealMessage = function () {
            if (msgAnim || scroll.visible) return;
            scroll.visible = true;
            band.visible = true;
            if (reduceMotion) {
                water.visible = true;
                waterTop.visible = true;
                return;
            }
            // свиток «выпадает» из горлышка и падает на дно
            scroll.position.set(0.05, 1.55, 0);
            scroll.rotation.z = -0.5;
            scroll.scale.setScalar(0.45);
            band.position.set(0.05, 1.55, 0);
            band.scale.setScalar(0.45);
            msgAnim = { start: performance.now(), dur: 1500 };
        };

        // --- Тень ---
        const shadow = new THREE.Mesh(
            new THREE.CircleGeometry(0.95, 48),
            new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38 })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -2.05;
        shadow.scale.set(1, 0.30, 1);
        group.add(shadow);

               // --- Посадка в кадр: гарантированно видно и дно, и пробку ---
        group.scale.setScalar(1.0);

        // Охватываем объект так, чтобы бутылка целиком вписывалась в кадр с полями
        const box = new THREE.Box3().setFromObject(group);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        camera.position.set(0, center.y + 0.35, 0);
        camera.near = 0.1;
        camera.far = 100;

        function fitCamera() {
            const w = parent.clientWidth || 360;
            const h = parent.clientHeight || 460;
            camera.aspect = w / h;

            // вертикальный FOV задан (32°). Считаем дистанцию, чтобы высота бутылки
            // + отступы гарантированно влезли.
            const fov = camera.fov * Math.PI / 180;
            const heightWithMargin = size.y * 1.25; // 25% запаса сверху/снизу
            const dist = heightWithMargin / (2 * Math.tan(fov / 2));

            camera.position.set(0, center.y, Math.max(dist, 4));
            camera.lookAt(0, center.y, 0);
            camera.updateProjectionMatrix();

            renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
            renderer.setSize(w, h, false); // false: не трогаем CSS-размеры канваса
            renderer.domElement.style.width = '100%';
            renderer.domElement.style.height = '100%';
        }
        fitCamera();
        addEventListener('resize', fitCamera);
        // Параллакс
        let tRY = 0, tRX = 0, cRY = 0, cRX = 0;
        parent.addEventListener('mousemove', e => {
            const r = parent.getBoundingClientRect();
            const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
            const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
            tRY = nx * 0.55; tRX = ny * 0.20;
        });
        parent.addEventListener('mouseleave', () => { tRY = 0; tRX = 0; });

        let visible = true;
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(en => en.forEach(e => visible = e.isIntersecting), { threshold: 0.05 })
                .observe(parent);
        }

        let t = 0;
        (function anim() {
            requestAnimationFrame(anim);
            if (!visible) return;
            t += 0.016;
            cRY += (tRY - cRY) * 0.08;
            cRX += (tRX - cRX) * 0.08;

            if (!reduceMotion) {
                group.position.y = Math.sin(t * 1.1) * 0.05;
                group.rotation.z = Math.sin(t * 0.7) * 0.03;
            }
            group.rotation.y = cRY + (reduceMotion ? 0 : Math.sin(t * 0.5) * 0.08);
            group.rotation.x = cRX;

            // послание падает в бутылку, затем бутылка наполняется водой
            if (msgAnim) {
                const k = Math.min((performance.now() - msgAnim.start) / msgAnim.dur, 1);
                const dropEase = 1 - Math.pow(1 - Math.min(k / 0.55, 1), 3);           // падение свитка
                const wob = Math.sin(k * Math.PI * 4) * 0.18 * (1 - k);               // покачивание
                const sy = THREE.MathUtils.lerp(1.55, -0.75, dropEase);
                const sc = THREE.MathUtils.lerp(0.45, 1, dropEase);
                scroll.position.set(0.05, sy, 0);
                scroll.scale.setScalar(sc);
                scroll.rotation.z = THREE.MathUtils.lerp(-0.5, 0.12, dropEase) + wob;
                band.position.set(0.05, sy, 0);
                band.scale.setScalar(sc);
                if (k > 0.45) {
                    const wt = Math.min((k - 0.45) / 0.55, 1);
                    const we = 1 - Math.pow(1 - wt, 2);
                    water.visible = true;
                    water.scale.y = Math.max(we, 0.001);
                    water.position.y = -1.955 + 0.475 * we;
                    if (we > 0.5) {
                        waterTop.visible = true;
                        waterTop.material.opacity = 0.25 * Math.min((we - 0.5) / 0.5, 1);
                    }
                }
                if (k >= 1) msgAnim = null;
            }

            renderer.render(scene, camera);
        })();
    })();
    // 12.2 КАРУСЕЛЬ ОТЗЫВОВ
    const reviewsCarousel = document.getElementById('reviewsCarousel');
    if (reviewsCarousel) {
        const track = document.getElementById('reviewsTrack');
        const prevBtnR = document.getElementById('reviewsPrev');
        const nextBtnR = document.getElementById('reviewsNext');
        const dotsWrapR = document.getElementById('reviewsDots');
        const cards = [...track.querySelectorAll('.review-card')];
        let perView = 3;
        let page = 0;

        function getPerView() {
            const w = window.innerWidth;
            if (w <= 560) return 1;
            if (w <= 900) return 2;
            return 3;
        }
        function pagesCount() {
            return Math.max(1, Math.ceil(cards.length / perView));
        }
        function renderDots() {
            if (!dotsWrapR) return;
            const total = pagesCount();
            dotsWrapR.innerHTML = '';
            for (let i = 0; i < total; i++) {
                const d = document.createElement('button');
                d.className = 'reviews-dot' + (i === page ? ' active' : '');
                d.setAttribute('aria-label', 'Отзывы ' + (i + 1));
                d.addEventListener('click', () => { page = i; update(); });
                dotsWrapR.appendChild(d);
            }
        }
        function update() {
            const total = pagesCount();
            if (page > total - 1) page = total - 1;
            if (page < 0) page = 0;
            const gap = 24;
            const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width : 300;
            const step = (cardWidth + gap) * perView;
            track.style.transform = `translateX(${-page * step}px)`;
            [...dotsWrapR.children].forEach((d, i) => d.classList.toggle('active', i === page));
        }
        function next() { page = Math.min(pagesCount() - 1, page + 1); update(); }
        function prev() { page = Math.max(0, page - 1); update(); }

        if (prevBtnR) prevBtnR.addEventListener('click', prev);
        if (nextBtnR) nextBtnR.addEventListener('click', next);

        let swipeStartX = 0, swipeDx = 0, swiping = false;
        track.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse') return;
            swiping = true; swipeStartX = e.clientX; swipeDx = 0;
        });
        track.addEventListener('pointermove', (e) => {
            if (!swiping) return;
            swipeDx = e.clientX - swipeStartX;
        });
        const endSwipe = () => {
            if (!swiping) return;
            swiping = false;
            if (Math.abs(swipeDx) > 50) { swipeDx < 0 ? next() : prev(); }
            swipeDx = 0;
        };
        track.addEventListener('pointerup', endSwipe);
        track.addEventListener('pointercancel', endSwipe);

        window.addEventListener('resize', () => {
            const np = getPerView();
            if (np !== perView) {
                perView = np;
                page = 0;
                renderDots();
            }
            update();
        });

        perView = getPerView();
        renderDots();
        update();
    }

    // 13. BEST PROJECTS — галерея
    const personalGallery = document.getElementById('personalGallery');
    if (personalGallery) {
        const galleryCards = [...personalGallery.querySelectorAll('.gallery-card')];
        let focusedGalleryCard = null;

        function arrangeGallery(focusedCard) {
            galleryCards.forEach((card, index) => {
                card.classList.remove('is-focused', 'is-left', 'is-right');
                const isFocused = card === focusedCard;
                card.setAttribute('aria-pressed', String(isFocused));
                if (isFocused) {
                    card.classList.add('is-focused');
                } else if (focusedCard) {
                    const focusedIndex = galleryCards.indexOf(focusedCard);
                    const relativePosition = (index - focusedIndex + galleryCards.length) % galleryCards.length;
                    card.classList.add(relativePosition === 1 ? 'is-right' : 'is-left');
                }
            });
            focusedGalleryCard = focusedCard;
        }
        personalGallery.addEventListener('click', event => {
            const card = event.target.closest('.gallery-card');
            if (!card || !personalGallery.contains(card)) return;
            arrangeGallery(focusedGalleryCard === card ? null : card);
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && focusedGalleryCard) {
                arrangeGallery(null);
                focusedGalleryCard.focus();
            }
        });
        arrangeGallery(null);
    }

});
