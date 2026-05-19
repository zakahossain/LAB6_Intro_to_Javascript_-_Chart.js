import './styles.css'
import { Chart } from 'chart.js/auto' // A complete build of chart.js
import { csvParse } from 'd3' // d3's csv reader

// Default font color for everything chart.js draws
Chart.defaults.color = 'white'

// First chart: the 2026 session "dinner calendar" — a daily time series of how
// many lobbyist-funded dinners/receptions were held and how much they cost.
async function loadAndChartData() {
	const response = await fetch('data/session_events_by_date.csv') // relative path; Vite serves /public at root
	const csvText = await response.text() // the text content of the file
	const data = csvParse(csvText) // turn the CSV text into an array of row objects

	const ctx = document.getElementById('chart') // the canvas where the chart is drawn

	new Chart(ctx, {
		type: 'line',
		data: {
			labels: data.map(d => d.date_label), // x-axis: one calendar day per row
			datasets: [
				{
					label: 'Events per day',
					data: data.map(d => d.num_events),
					borderColor: 'red',
					fill: false,
					yAxisID: 'y' // plotted against the left axis (counts)
				},
				{
					label: 'Reported spending per day (USD)',
					data: data.map(d => d.total_spending),
					borderColor: '#7dd3fc',
					fill: false,
					yAxisID: 'y1' // plotted against the right axis (dollars)
				}
			]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			plugins: {
				legend: {
					labels: {
						font: { size: 16, weight: 'bold' }
					}
				}
			},
			scales: {
				y: {
					beginAtZero: true,
					position: 'left',
					title: {
						display: true,
						text: 'Dinners & Receptions',
						font: { size: 16, weight: 'bold' }
					}
				},
				y1: {
					beginAtZero: true,
					position: 'right',
					grid: { drawOnChartArea: false }, // keep only the left axis gridlines
					title: {
						display: true,
						text: 'Reported Spending (USD)',
						font: { size: 16, weight: 'bold' }
					}
				},
				x: {
					title: {
						display: true,
						text: 'Date (2026 Legislative Session)',
						font: { size: 16, weight: 'bold' }
					}
				}
			}
		}
	})
}

loadAndChartData()

// Second chart: a grouped bar chart comparing Maryland utility lobbying-event
// spending across the 2025 and 2026 legislative sessions.
async function loadAndChartUtilities() {
	const response = await fetch('data/utility_comparison.csv')
	const csvText = await response.text()
	const data = csvParse(csvText)

	const ctx = document.getElementById('utility-chart')

	new Chart(ctx, {
		type: 'bar',
		data: {
			labels: data.map(d => d.utility), // one bar group per utility
			datasets: [
				{
					label: '2025 Session',
					data: data.map(d => d['2025 session']),
					backgroundColor: '#94a3b8' // muted slate, matches chart 1's secondary line
				},
				{
					label: '2026 Session',
					data: data.map(d => d['2026 session']),
					backgroundColor: 'red'
				}
			]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			plugins: {
				legend: {
					labels: {
						font: { size: 16, weight: 'bold' }
					}
				}
			},
			scales: {
				y: {
					beginAtZero: true,
					title: {
						display: true,
						text: 'Reported Event Spending (USD)',
						font: { size: 16, weight: 'bold' }
					}
				},
				x: {
					title: {
						display: true,
						text: 'Utility Company',
						font: { size: 16, weight: 'bold' }
					}
				}
			}
		}
	})
}

loadAndChartUtilities()
