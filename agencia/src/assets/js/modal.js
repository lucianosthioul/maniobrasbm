document.addEventListener('DOMContentLoaded', () => {
    const serviceModal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModalButton');

    const modalTitle = document.getElementById('modal-service-title');
    const modalDesc = document.getElementById('modal-service-desc');
    const modalPrices = document.getElementById('modal-service-prices');
    const modalIconContainer = document.getElementById('modal-icon-container');
    const modalImageContainer = document.getElementById('modal-image-container');
    const modalServiceImage = document.getElementById('modal-service-image');
    const modalServicesSection = document.getElementById('modal-services-section');
    const modalServiceList = document.getElementById('modal-service-list');

    const openModal = (data) => {
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalIconContainer.innerHTML = data.icon;

        // Imagen al lado de los servicios referenciales
        if (data.image) {
            modalServiceImage.src = data.image;
            modalServiceImage.alt = data.title;
            modalImageContainer.classList.remove('hidden');
        } else {
            modalImageContainer.classList.add('hidden');
        }

        // Servicios incluidos (data-services, opcional)
        modalServiceList.innerHTML = '';
        if (data.services) {
            const items = data.services.split('|');
            items.forEach(item => {
                if (!item.trim()) return;
                const li = document.createElement('li');
                li.className = "flex items-start gap-2 text-sm text-gray-600";
                li.innerHTML = `<svg class="w-4 h-4 text-covepa-red mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg><span>${item.trim()}</span>`;
                modalServiceList.appendChild(li);
            });
            modalServicesSection.classList.remove('hidden');
        } else {
            modalServicesSection.classList.add('hidden');
        }

        // Servicios referenciales — items normales, o títulos de grupo si terminan en ":"
        modalPrices.innerHTML = '';
        const pricesArray = data.price.split('|');
        pricesArray.forEach(price => {
            const trimmed = price.trim();
            if (!trimmed) return;
            const li = document.createElement('li');
            if (trimmed.endsWith(':')) {
                // Título de grupo — sin pill, solo texto destacado
                li.className = "text-xs font-bold text-gray-500 uppercase tracking-wider pt-2 pb-0.5";
                li.textContent = trimmed;
            } else {
                const name = trimmed.split(':')[0].trim();
                li.className = "flex items-center gap-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5";
                li.innerHTML = `<svg class="w-3 h-3 text-covepa-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg><span>${name}</span>`;
            }
            modalPrices.appendChild(li);
        });

        serviceModal.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        serviceModal.classList.add('opacity-0', 'invisible', 'pointer-events-none');
        modalContent.classList.remove('scale-100');
        modalContent.classList.add('scale-95');
        document.body.style.overflow = 'auto';
    };

    const servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
        servicesGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.service-item');
            if (card) {
                e.preventDefault();
                openModal({
                    title: card.dataset.title || 'Servicio',
                    desc: card.dataset.desc || 'Sin descripción disponible.',
                    price: card.dataset.price || 'Consultar valores.',
                    icon: card.dataset.icon || '',
                    image: card.dataset.image || '',
                    services: card.dataset.services || ''
                });
            }
        });
    }

    closeModalBtn.addEventListener('click', closeModal);
    serviceModal.addEventListener('click', (e) => { if (e.target === serviceModal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !serviceModal.classList.contains('invisible')) closeModal(); });
});