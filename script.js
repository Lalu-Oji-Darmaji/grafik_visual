        const data = {
            categorical: {
                labels: ['Elektronik', 'Pakaian', 'Makanan', 'Buku', 'Olahraga'],
                values: [120, 85, 75, 50, 40],
                colors: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff']
            },
            temporal: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                values: [65, 59, 80, 81, 56, 55],
                color: '#ff6384'
            },
            comparison: {
                labels: ['Jabodetabek', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur'],
                values: [180, 125, 110, 95],
                colors: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0']
            },
            yearly: {
                labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
                values: [200, 250, 300, 350, 400, 420, 460, 480, 520, 560, 600],
                color: '#27ae60'
            },
            topProducts: {
                labels: ['Smartphone', 'Laptop', 'Headset', 'Smartwatch', 'Kamera'],
                values: [500, 350, 250, 200, 150],
                colors: ['#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0', '#9966ff']
            }
        };

        const analysis = {
            categorical: {
                executive: "Bar chart cocok untuk eksekutif yang perlu melihat perbandingan antar kategori secara cepat.",
                technical: "Dot plot lebih tepat untuk analis yang membutuhkan presisi tinggi dalam membandingkan nilai kategori.",
                general: "Bar chart mudah dipahami oleh audiens umum untuk menunjukkan perbandingan antar kategori."
            },
            temporal: {
                executive: "Line chart ideal untuk menunjukkan tren waktu bagi eksekutif yang fokus pada pertumbuhan.",
                technical: "Line chart dengan titik data membantu analis melihat nilai spesifik tiap periode.",
                general: "Line chart mudah dipahami oleh audiens umum untuk melihat pola tren dari waktu ke waktu."
            },
            comparison: {
                executive: "Bar chart horizontal memudahkan eksekutif membandingkan performa antar wilayah.",
                technical: "Bar chart horizontal membantu analis melihat perbandingan yang akurat antar kategori.",
                general: "Bar chart horizontal mudah dibaca dan dipahami untuk perbandingan wilayah."
            },
            yearly: {
                executive: "Line chart menunjukkan tren pertumbuhan penjualan tahunan, membantu pengambilan keputusan strategis.",
                technical: "Line chart memberikan visual yang jelas untuk menganalisis pola kenaikan penjualan tiap tahun.",
                general: "Grafik ini memperlihatkan perkembangan penjualan dari 2015 hingga 2025 secara mudah dipahami."
            },
            topProducts: {
                executive: "Pie chart (donut) efektif menampilkan proporsi kontribusi penjualan tiap produk untuk keputusan bisnis.",
                technical: "Analis dapat melihat dominasi produk tertentu terhadap total penjualan dengan cepat.",
                general: "Grafik lingkaran memudahkan audiens umum memahami produk yang paling laku di pasaran."
            }
        };

        let myChart = null;

        function generateVisualization() {
            const dataType = document.getElementById('dataType').value;
            const audience = document.getElementById('audience').value;

            if (myChart) myChart.destroy();
            const ctx = document.getElementById('dataChart').getContext('2d');

            let config;

            // Konfigurasi berdasarkan jenis data
            if (dataType === 'yearly') {
                config = {
                    type: 'line',
                    data: {
                        labels: data.yearly.labels,
                        datasets: [{
                            label: 'Jumlah Penjualan Tahunan',
                            data: data.yearly.values,
                            borderColor: data.yearly.color,
                            backgroundColor: data.yearly.color + '33',
                            fill: true,
                            tension: 0.3
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { title: { display: true, text: 'Tren Penjualan (2015–2025)' } },
                        scales: { y: { beginAtZero: true } }
                    }
                };
            } else if (dataType === 'topProducts') {
                config = {
                    type: 'doughnut',
                    data: {
                        labels: data.topProducts.labels,
                        datasets: [{
                            data: data.topProducts.values,
                            backgroundColor: data.topProducts.colors
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { title: { display: true, text: 'Produk Terlaris (Top 5)' } }
                    }
                };
            } else {
                config = {
                    type: dataType === 'temporal' ? 'line' : 'bar',
                    data: {
                        labels: data[dataType].labels,
                        datasets: [{
                            label: 'Jumlah Penjualan',
                            data: data[dataType].values,
                            backgroundColor: data[dataType].colors || data[dataType].color,
                            borderColor: data[dataType].color,
                            borderWidth: 2,
                            fill: dataType === 'temporal'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            title: {
                                display: true,
                                text: dataType === 'categorical'
                                    ? 'Penjualan per Kategori'
                                    : dataType === 'temporal'
                                        ? 'Trend Penjualan Bulanan'
                                        : 'Penjualan per Region'
                            }
                        },
                        scales: { y: { beginAtZero: true } }
                    }
                };
            }

            myChart = new Chart(ctx, config);
            document.getElementById('analysisText').innerHTML =
                `<h3>Analisis Visualisasi</h3>
                <p><strong>Jenis Data:</strong> ${document.getElementById('dataType').selectedOptions[0].text}</p>
                <p><strong>Profil Audiens:</strong> ${document.getElementById('audience').selectedOptions[0].text}</p>
                <p>${analysis[dataType][audience]}</p>`;
        }

        document.getElementById('generateBtn').addEventListener('click', generateVisualization);
        document.addEventListener('DOMContentLoaded', generateVisualization);