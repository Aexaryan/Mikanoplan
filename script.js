// Mikano Pro - Financial & Market Data Visualization
// Theme: Vibrant Tech Blues (Light Mode)

document.addEventListener('DOMContentLoaded', function () {

    // --- Chart Global Defaults ---
    Chart.defaults.font.family = "'Roboto', sans-serif";
    Chart.defaults.color = '#64748b'; // Slate 500
    Chart.defaults.scale.grid.color = '#e2e8f0'; // Slate 200
    Chart.defaults.plugins.tooltip.backgroundColor = '#1e293b'; // Slate 800
    Chart.defaults.plugins.tooltip.titleColor = '#fff';
    Chart.defaults.plugins.tooltip.bodyColor = '#e2e8f0';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.displayColors = false;

    // --- 1. Pricing Gap Chart (Executive Summary) ---
    const ctxPricing = document.getElementById('pricingGapChart');
    if (ctxPricing) {
        new Chart(ctxPricing, {
            type: 'bar',
            data: {
                labels: ['Independent Shop', 'Dealership'],
                datasets: [{
                    label: 'Avg Repair Cost ($)',
                    data: [320, 580],
                    backgroundColor: [
                        '#2563eb', // Blue (Good)
                        '#0f172a'  // Dark (Bad)
                    ],
                    borderRadius: 8,
                    barThickness: 50
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: '#64748b' },
                        grid: { color: '#e2e8f0' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#1e293b', font: { weight: '700' } }
                    }
                }
            }
        });
    }

    // --- 2. Fleet Age Chart (Market Dynamics) ---
    const ctxFleet = document.getElementById('fleetAgeChart');
    if (ctxFleet) {
        const gradientFleet = ctxFleet.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradientFleet.addColorStop(0, 'rgba(37, 99, 235, 0.2)'); // Blue Fade
        gradientFleet.addColorStop(1, 'rgba(37, 99, 235, 0.0)');

        new Chart(ctxFleet, {
            type: 'line',
            data: {
                labels: ['2015', '2017', '2019', '2021', '2023', '2025'],
                datasets: [{
                    label: 'Avg Vehicle Age (Years)',
                    data: [9.2, 9.4, 9.7, 10.1, 10.3, 10.5],
                    borderColor: '#2563eb',
                    backgroundColor: gradientFleet,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    pointBackgroundColor: '#f97316',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { display: false, min: 8 },
                    x: { grid: { display: false }, ticks: { color: '#64748b' } }
                }
            }
        });
    }

    // --- 3. Digital Adoption Chart (Market Dynamics) ---
    const ctxDigital = document.getElementById('digitalAdoptionChart');
    if (ctxDigital) {
        new Chart(ctxDigital, {
            type: 'doughnut',
            data: {
                labels: ['Digital Booking', 'Phone/Walk-in'],
                datasets: [{
                    data: [40, 60],
                    backgroundColor: [
                        '#f97316', // Orange
                        '#e2e8f0'  // Slate 200
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { usePointStyle: true, boxWidth: 8, color: '#64748b' }
                    }
                }
            }
        });
    }

    // --- 4. LTV:CAC Chart (Unit Economics) ---
    const ctxLtv = document.getElementById('ltvCacChart');
    if (ctxLtv) {
        new Chart(ctxLtv, {
            type: 'bar',
            data: {
                labels: ['CAC', 'LTV (3yr)'],
                datasets: [{
                    label: 'USD $',
                    data: [35, 185],
                    backgroundColor: [
                        '#ef4444', // Red
                        '#10b981'  // Green
                    ],
                    borderRadius: 6,
                    barThickness: 40
                }]
            },
            options: {
                indexAxis: 'y', // Horizontal bar
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
                    y: { grid: { display: false }, ticks: { color: '#fff', font: { weight: '700' } } } // White text for dark card
                }
            }
        });
    }

    // --- 5. Revenue Projection (Unit Economics) ---
    const ctxRev = document.getElementById('revenueChart');
    if (ctxRev) {
        new Chart(ctxRev, {
            type: 'line',
            data: {
                labels: ['Year 1', 'Year 2', 'Year 3'],
                datasets: [{
                    label: 'Gross Revenue ($M)',
                    data: [0.5, 2.8, 8.5],
                    borderColor: '#22d3ee', // Cyan (pops on dark bg)
                    borderWidth: 3,
                    tension: 0.3,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#22d3ee',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(255,255,255,0.1)' },
                        ticks: { color: '#94a3b8', callback: function (value) { return '$' + value + 'M'; } }
                    },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                }
            }
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = '#0f172a'; // Brand Dark
                navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'transparent';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // --- Budget Chart (Budget Page) ---
    const ctxBudget = document.getElementById('budgetChart');
    if (ctxBudget) {
        new Chart(ctxBudget, {
            type: 'doughnut',
            data: {
                labels: ['Tech & Infra (35%)', 'Marketing (25%)', 'Network Supply (20%)', 'Ops & Risk (20%)'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: [
                        '#2563eb', // Blue (Tech)
                        '#f97316', // Orange (Marketing)
                        '#0f172a', // Dark (Network)
                        '#64748b'  // Slate (Ops/Risk)
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { usePointStyle: true, boxWidth: 8, color: '#64748b' }
                    }
                }
            }
        });
    }
});
