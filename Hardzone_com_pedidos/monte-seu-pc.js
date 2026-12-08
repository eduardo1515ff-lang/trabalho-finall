(() => {
    const slots = [
        {
            key: 'cpu', label: 'Processador', icon: '🧠', required: true, match: /processador|ryzen|core i[3579]/i
        },
        {
            key: 'cooler', label: 'Cooler do processador', icon: '❄️', required: true, match: /cooler|water ?cooler|refrigeração/i
        },
        {
            key: 'board', label: 'Placa-mãe', icon: '🧩', required: true, match: /placa.?mãe|motherboard/i
        },
        {
            key: 'ram', label: 'Memória RAM', icon: '📦', required: true, match: /memória|memoria|ram/i
        },
        {
            key: 'gpu', label: 'Placa de vídeo', icon: '🎮', required: true, match: /placa de vídeo|placa de video|gpu|geforce|radeon|rtx/i
        },
        {
            key: 'storage', label: 'HD / SSD', icon: '💾', required: true, match: /ssd|hd |hdd|armazenamento/i
        },
        {
            key: 'case', label: 'Gabinete', icon: '🖥️', required: true, match: /gabinete|case/i
        },
        {
            key: 'psu', label: 'Fonte de alimentação', icon: '🔌', required: true, match: /fonte|psu/i
        }
    ];
    const selected = {};
    let activeSlot = null;
    const $ = id => document.getElementById(id);
    const fmt = value => value.toLocaleString('pt-BR', {
        style: 'currency', currency: 'BRL'
    });
    const getName = p => (p.n || '').toLowerCase();
    const allProducts = (typeof catalog !== 'undefined' ? catalog : []);
    const productsFor = slot => allProducts.filter(p => slot.match.test(getName(p)));
    const pix = p => Number(p.p || 0) * .9;
    const socket = name => /\bam4\b/i.test(name) ? 'AM4' : /\bam5\b/i.test(name) ? 'AM5' : /lga\s?1700/i.test(name) ? 'LGA1700' : /lga\s?1851/i.test(name) ? 'LGA1851' : null;
    const ramType = name => /ddr5/i.test(name) ? 'DDR5' : /ddr4/i.test(name) ? 'DDR4' : null;
    function compatibilityMessages() {
        const cpu = selected.cpu && getName(selected.cpu), board = selected.board && getName(selected.board), ram = selected.ram && getName(selected.ram);
        const issues = [];
        if (cpu && board) {
            const a = socket(cpu), b = socket(board);
            if (a && b && a !== b)
                issues.push(`Soquete incompatível: processador ${a} e placa-mãe ${b}.`);
        }
        if (board && ram) {
            const a = ramType(board), b = ramType(ram);
            if (a && b && a !== b)
                issues.push(`Memória incompatível: placa-mãe ${a} e memória ${b}.`);
        }
        return issues;
    }
    function renderSlots() {
        $('builderSlots').innerHTML = slots.map(s => { const p = selected[s.key]; return `<article class="builder-slot"><div class="slot-icon">${s.icon}</div><div class="slot-copy"><strong>${s.label}${s.required ? ' *' : ''}</strong><small>${p ? escapeHtml(p.n) : 'Nenhuma peça selecionada'}</small><div class="slot-price">${p ? fmt(pix(p)) + ' no Pix' : ''}</div></div><button class="slot-button ${p ? 'selected' : ''}" data-pick="${s.key}">${p ? 'Trocar peça' : 'Adicionar peça'}</button></article>`; }).join('');
        document.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => openPicker(b.dataset.pick)));
        updateSummary();
    }
    function escapeHtml(v) { return String(v).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c])); }
    function openPicker(key) { activeSlot = slots.find(s => s.key === key); $('pickerTitle').textContent = activeSlot.label; $('pickerSearch').value = ''; renderPicker(); $('componentPicker').hidden = false; $('pickerSearch').focus(); }
    function renderPicker() {
        const q = $('pickerSearch').value.trim().toLowerCase();
        const list = productsFor(activeSlot).filter(p => !q || `${p.n} ${p.k || ''}`.toLowerCase().includes(q));
        $('pickerResults').innerHTML = list.length ? list.map(p => `<article class="picker-product"><img src="${escapeHtml(p.i || '')}" alt="" onerror="this.style.visibility='hidden'"><div><strong>${escapeHtml(p.n)}</strong><small>${p.t || 'Produto do catálogo'} · ${p.r || 0} estrelas</small><b>${fmt(pix(p))} no Pix</b></div><button data-select-product="${p.id}">Selecionar</button></article>`).join('') : '<div class="picker-empty">Nenhum produto encontrado nesta categoria.</div>';
        document.querySelectorAll('[data-select-product]').forEach(b => b.addEventListener('click', () => { const p = allProducts.find(x => String(x.id) === b.dataset.selectProduct); if (!p)
            return; selected[activeSlot.key] = p; $('componentPicker').hidden = true; renderSlots(); }));
    }
    function updateSummary() {
        const chosen = slots.filter(s => selected[s.key]);
        const regular = chosen.reduce((a, s) => a + Number(selected[s.key].p || 0), 0);
        const total = chosen.reduce((a, s) => a + pix(selected[s.key]), 0);
        const count = chosen.length;
        const issues = compatibilityMessages();
        $('buildTotal').textContent = fmt(total);
        $('buildRegular').textContent = fmt(regular);
        $('buildSaving').textContent = fmt(regular - total);
        $('buildProgressText').textContent = `${count} de ${slots.length} peças`;
        $('buildProgress').style.width = `${count / slots.length * 100}%`;
        $('summaryItems').innerHTML = chosen.map(s => `<div class="summary-item"><span>${s.label}</span><b>${fmt(pix(selected[s.key]))}</b></div>`).join('') || '<div class="summary-item">Nenhuma peça selecionada</div>';
        const watts = chosen.reduce((a, s) => a + (s.key === 'gpu' ? 220 : s.key === 'cpu' ? 95 : s.key === 'cooler' ? 8 : s.key === 'board' ? 45 : s.key === 'ram' ? 10 : s.key === 'storage' ? 8 : 0), 0);
        $('powerEstimate').textContent = watts ? `~${watts} W (estimativa)` : 'Aguardando componentes';
        $('compatNotice').textContent = issues.length ? issues.join(' ') : 'Nenhum conflito básico identificado entre os componentes selecionados. Isso não substitui a conferência das especificações técnicas.';
        $('compatNotice').classList.toggle('warning', issues.length > 0);
        $('buildHint').textContent = issues.length ? 'Corrija as incompatibilidades antes de adicionar a montagem ao carrinho.' : count === slots.length ? 'Configuração completa! Revise as peças antes de continuar.' : `Faltam ${slots.length - count} componente(s) obrigatório(s).`;
        $('addBuildCart').disabled = count !== slots.length || issues.length > 0;
    }
    function clearBuild() { Object.keys(selected).forEach(k => delete selected[k]); renderSlots(); }
    $('pickerSearch').addEventListener('input', renderPicker);
    $('closePicker').addEventListener('click', () => $('componentPicker').hidden = true);
    $('componentPicker').addEventListener('click', e => { if (e.target.matches('[data-close-picker]'))
        $('componentPicker').hidden = true; });
    $('clearBuild').addEventListener('click', clearBuild);
    $('saveBuild').addEventListener('click', () => { localStorage.setItem('hardzone_pc_build_v1', JSON.stringify(Object.fromEntries(Object.entries(selected).map(([k, p]) => [k, p.id])))); $('saveBuild').textContent = 'Configuração salva!'; });
    $('addBuildCart').addEventListener('click', () => { let cart = {}; try {
        cart = JSON.parse(localStorage.getItem('hardzone_cart_v1') || '{}') || {};
    }
    catch { } slots.forEach(s => { if (selected[s.key]) {
        const id = String(selected[s.key].id);
        cart[id] = Math.min((Number(cart[id]) || 0) + 1, 10);
    } }); localStorage.setItem('hardzone_cart_v1', JSON.stringify(cart)); alert('As peças da sua montagem foram adicionadas ao carrinho. Você será levado à loja para revisar os itens.'); location.href = 'trabalho.html'; });
    try {
        const saved = JSON.parse(localStorage.getItem('hardzone_pc_build_v1') || '{}');
        Object.entries(saved).forEach(([k, id]) => { const p = allProducts.find(x => x.id === Number(id)); if (p && slots.some(s => s.key === k))
            selected[k] = p; });
    }
    catch { }
    renderSlots();
})();
