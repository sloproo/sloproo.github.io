
document.addEventListener('DOMContentLoaded', () => {
    fetch('sam_archive.json')
        .then(response => response.json())
        .then(data => {
            renderPage(data);
        })
        .catch(err => console.error('Error loading archive:', err));
});

const MONTH_NAMES = [
    'Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu', 'Toukokuu', 'Kesäkuu',
    'Heinäkuu', 'Elokuu', 'Syyskuu', 'Lokakuu', 'Marraskuu', 'Joulukuu'
];

const WEEKDAYS = ['Ma', 'Ti', 'Ke', 'To', 'Pe', 'La', 'Su'];

function renderPage(data) {
    // Group puzzles by date and puzzle packs
    const puzzleGroups = new Map();
    const puzzlePacks = new Map(); // Map<number, Puzzle[]>

    let minDate = new Date();
    let maxDate = new Date(0);

    data.forEach(item => {
        if (item.puzzle_pack != null) {
            if (!puzzlePacks.has(item.puzzle_pack)) {
                puzzlePacks.set(item.puzzle_pack, []);
            }
            puzzlePacks.get(item.puzzle_pack).push(item);
        } else if (item.date && item.date !== 'void') {
            if (!puzzleGroups.has(item.date)) {
                puzzleGroups.set(item.date, []);
            }
            puzzleGroups.get(item.date).push(item);

            // Skip fallback date for min/max calculation of calendar
            if (item.date !== '2025-01-01') {
                const parts = item.date.split('-');
                const d = new Date(parts[0], parts[1] - 1, parts[2]);
                if (d < minDate) minDate = d;
                if (d > maxDate) maxDate = d;
            }
        }
    });

    // Sort puzzles within each date group (Primary: Flavor Text, Secondary: Stats)
    puzzleGroups.forEach((puzzles) => {
        puzzles.sort((a, b) => {
            const aHasFlavor = !!a.flavor_text;
            const bHasFlavor = !!b.flavor_text;
            if (aHasFlavor && !bHasFlavor) return -1;
            if (!aHasFlavor && bHasFlavor) return 1;

            const aHasStats = !!a.stats;
            const bHasStats = !!b.stats;
            if (aHasStats && !bHasStats) return -1;
            if (!aHasStats && bHasStats) return 1;

            return 0;
        });
    });

    renderCalendar(puzzleGroups, minDate, maxDate);
    renderExtraPuzzles(puzzleGroups, puzzlePacks);
}

function getPrimaryPuzzle(puzzles) {
    if (!puzzles || puzzles.length === 0) return null;
    // Prefer one with stats
    const withStats = puzzles.filter(p => p.stats);
    if (withStats.length > 0) return withStats[0];
    return puzzles[0];
}

function renderCalendar(puzzleGroups, minDate, maxDate) {
    const container = document.getElementById('calendar-container');
    container.innerHTML = '';

    if (puzzleGroups.size === 0) {
        container.innerHTML = 'Ei dataa.';
        return;
    }

    const startYear = minDate.getFullYear();
    const endYear = maxDate.getFullYear();

    for (let year = endYear; year >= startYear; year--) {
        const yearMonths = [];

        for (let month = 0; month < 12; month++) {
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const monthStart = new Date(year, month, 1);
            const monthEnd = new Date(year, month, daysInMonth);

            if (monthEnd < minDate || monthStart > maxDate) continue;

            // Check if month has any puzzles (excluding solo fallback 2025-01-01)
            let monthHasPuzzles = false;
            for (let d = 1; d <= daysInMonth; d++) {
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                const p = puzzleGroups.get(dateStr);
                if (p && p.length > 0) {
                    // If it's 2025-01-01, it only counts if it's NOT the grouped fallback one we skip in calendar
                    if (dateStr === '2025-01-01' && p.length > 1) continue;
                    monthHasPuzzles = true;
                    break;
                }
            }

            if (!monthHasPuzzles) continue;

            const monthBlock = document.createElement('div');
            monthBlock.className = 'month-block';

            const monthName = document.createElement('div');
            monthName.className = 'month-name';
            monthName.textContent = MONTH_NAMES[month];
            monthBlock.appendChild(monthName);

            const grid = document.createElement('div');
            grid.className = 'calendar-grid';

            WEEKDAYS.forEach(day => {
                const dh = document.createElement('div');
                dh.className = 'day-header';
                dh.textContent = day;
                grid.appendChild(dh);
            });

            let firstDay = new Date(year, month, 1).getDay();
            firstDay = (firstDay === 0) ? 6 : firstDay - 1;

            for (let i = 0; i < firstDay; i++) {
                const empty = document.createElement('div');
                empty.className = 'day-cell empty';
                grid.appendChild(empty);
            }

            for (let d = 1; d <= daysInMonth; d++) {
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

                // Special case: skip fallback date in calendar if it's the artificial one
                if (dateStr === '2025-01-01' && (puzzleGroups.get(dateStr)?.length || 0) > 1) {
                    const empty = document.createElement('div');
                    empty.className = 'day-cell empty';
                    empty.textContent = d;
                    grid.appendChild(empty);
                    continue;
                }

                const puzzles = puzzleGroups.get(dateStr);
                let dayCell;

                if (puzzles && puzzles.length > 0) {
                    const primary = getPrimaryPuzzle(puzzles);
                    dayCell = document.createElement('a');
                    dayCell.className = 'day-cell has-puzzle';
                    dayCell.href = primary.share_url;
                    dayCell.target = '_blank';

                    if (puzzles.length > 1) {
                        const count = document.createElement('span');
                        count.style.fontSize = '8px';
                        count.style.position = 'absolute';
                        count.style.bottom = '1px';
                        count.style.right = '2px';
                        count.textContent = `x${puzzles.length}`;
                        dayCell.style.position = 'relative';
                        dayCell.appendChild(count);
                    }

                    setupTooltip(dayCell, puzzles);
                } else {
                    dayCell = document.createElement('div');
                    dayCell.className = 'day-cell';
                }

                const num = document.createTextNode(d);
                dayCell.appendChild(num);
                grid.appendChild(dayCell);
            }

            monthBlock.appendChild(grid);
            yearMonths.push(monthBlock);
        }

        if (yearMonths.length > 0) {
            const yearHeader = document.createElement('div');
            yearHeader.className = 'year-header';
            yearHeader.textContent = year;
            container.appendChild(yearHeader);

            const monthsContainer = document.createElement('div');
            monthsContainer.className = 'months-container';
            yearMonths.forEach(m => monthsContainer.appendChild(m));
            container.appendChild(monthsContainer);
        }
    }
}

function renderExtraPuzzles(puzzleGroups, puzzlePacks) {
    const section = document.getElementById('extra-puzzles-section');
    const container = document.getElementById('extra-puzzles-container');
    container.innerHTML = '';

    const extraDates = Array.from(puzzleGroups.keys()).filter(date => {
        return date === '2025-01-01' || puzzleGroups.get(date).length > 1;
    }).sort((a, b) => b.localeCompare(a)); // Newest first

    if (extraDates.length === 0 && puzzlePacks.size === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';

    // 1. Render Extra Dated Puzzles
    if (extraDates.length > 0) {
        extraDates.forEach(date => {
            const puzzles = puzzleGroups.get(date);
            const groupDiv = document.createElement('div');
            groupDiv.style.marginBottom = '10px';
            groupDiv.style.textAlign = 'left';

            const dateParts = date.split('-');
            const dateFormatted = date === '2025-01-01' ? 'Tuntematon pvm' : `${dateParts[2]}.${dateParts[1]}.${dateParts[0]}`;

            puzzles.forEach((p, index) => {
                const link = document.createElement('a');
                link.href = p.share_url;
                link.target = '_blank';
                link.className = 'nav-button archive-button';

                const name = puzzles.length > 1 ? `${dateFormatted} #${index + 1}` : dateFormatted;
                link.textContent = name;

                setupTooltip(link, [p]);
                groupDiv.appendChild(link);
            });
            container.appendChild(groupDiv);
        });
    }

    // 2. Render Puzzle Packs
    if (puzzlePacks.size > 0) {
        // Sort packs (e.g., Pack 1, Pack 2...)
        const sortedPacks = Array.from(puzzlePacks.keys()).sort((a, b) => a - b);

        sortedPacks.forEach(packNum => {
            const packHeader = document.createElement('h3');
            packHeader.style.fontSize = '16px';
            packHeader.style.marginTop = '15px';
            packHeader.style.marginBottom = '5px';
            packHeader.textContent = `Puzzle Pack #${packNum}`;
            container.appendChild(packHeader);

            const packDiv = document.createElement('div');
            packDiv.style.marginBottom = '10px';
            packDiv.style.textAlign = 'left';

            const puzzles = puzzlePacks.get(packNum);
            // Sort by puzzle_number within pack if available
            puzzles.sort((a, b) => (a.puzzle_number || 0) - (b.puzzle_number || 0));

            puzzles.forEach(p => {
                const link = document.createElement('a');
                link.href = p.share_url;
                link.target = '_blank';
                link.className = 'nav-button archive-button';

                link.textContent = p.puzzle_number ? `Tehtävä #${p.puzzle_number}` : 'Tehtävä';

                setupTooltip(link, [p]);
                packDiv.appendChild(link);
            });
            container.appendChild(packDiv);
        });
    }
}

// Tooltip Logic
let tooltipTimeout;
const TOOLTIP_DELAY = 500;
const tooltip = document.getElementById('hover-tooltip');

function setupTooltip(element, puzzles) {
    element.addEventListener('mouseenter', () => {
        tooltipTimeout = setTimeout(() => {
            showTooltip(element, puzzles);
        }, TOOLTIP_DELAY);
    });

    element.addEventListener('mouseleave', () => {
        clearTimeout(tooltipTimeout);
        hideTooltip();
    });
}

function formatTime(ms) {
    if (!ms) return '-';
    const s = ms / 1000;
    if (s < 60) return s.toFixed(1) + 's';
    const m = Math.floor(s / 60);
    const remS = (s % 60).toFixed(0);
    return `${m}m ${remS}s`;
}

function showTooltip(element, puzzles) {
    if (!tooltip) return;

    let html = '';
    puzzles.forEach((data, index) => {
        if (index > 0) html += '<hr style="border: 0; border-top: 2px solid #000; margin: 10px 0;">';

        let statsHtml = '';
        if (data.stats) {
            const stats = data.stats;
            const perfectRate = stats.perfect_rate ? (stats.perfect_rate * 100).toFixed(1) + '%' : null;
            const noHintRate = stats.no_hint_rate ? (stats.no_hint_rate * 100).toFixed(1) + '%' : null;

            statsHtml = `
                <hr style="margin: 5px 0;">
                <div class="stat-row"><span>Top 1%:</span> <span>${formatTime(stats.p1)}</span></div>
                <div class="stat-row"><span>Top 5%:</span> <span>${formatTime(stats.p5)}</span></div>
                <div class="stat-row"><span>Top 10%:</span> <span>${formatTime(stats.p10)}</span></div>
                <div class="stat-row"><span>Top 25%:</span> <span>${formatTime(stats.p25)}</span></div>
                <div class="stat-row"><span>Top 50%:</span> <span>${formatTime(stats.p50)}</span></div>
                ${stats.p75 ? `<div class="stat-row"><span>Top 75%:</span> <span>${formatTime(stats.p75)}</span></div>` : ''}
                <div class="stat-row" style="margin-top:5px; border-top:1px dashed #ccc;">
                    <span>Tyylipuhtaat:</span> <span>${perfectRate || 'N/A'}</span>
                </div>
                ${noHintRate ? `<div class="stat-row"><span>Ilman vihjeitä:</span> <span>${noHintRate}</span></div>` : ''}
            `;
        }

        let title = data.date || '';
        if (!title && data.puzzle_pack != null) {
            title = `Puzzle Pack #${data.puzzle_pack}`;
            if (data.puzzle_number != null) title += ` Tehtävä #${data.puzzle_number}`;
        }

        // Show author if present (community puzzles)
        const authorHtml = data.author
            ? `<div style="margin-top:3px; color:#555; font-size:0.9em;">✏️ ${data.author}</div>`
            : '';

        html += `
            <div style="${puzzles.length > 1 ? 'padding: 5px; background: rgba(0,0,0,0.05);' : ''}">
                <h4>${title}${puzzles.length > 1 && data.date ? ` (#${index + 1})` : ''}</h4>
                <b>${data.difficulty || 'Vaikeustaso ei tiedossa'}</b>${authorHtml}<br>
                ${data.flavor_text ? `<i>${data.flavor_text}</i>` : ''}
                ${statsHtml}
            </div>
        `;
    });

    tooltip.innerHTML = html;
    tooltip.style.display = 'block';

    const rect = element.getBoundingClientRect();
    tooltip.style.left = (window.scrollX + rect.left + 25) + 'px';
    tooltip.style.top = (window.scrollY + rect.top + 25) + 'px';

    requestAnimationFrame(() => {
        tooltip.classList.add('visible');
    });
}

function hideTooltip() {
    if (!tooltip) return;
    tooltip.classList.remove('visible');
    tooltip.style.display = 'none';
}
