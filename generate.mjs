
import fs from 'fs';
import path from 'path';

const talks = JSON.parse(fs.readFileSync('talks.json', 'utf-8'));

function formatTime(date) {
  return date.toTimeString().slice(0, 5);
}

function generateSchedule(talks) {
  let scheduleHtml = '';
  const startTime = new Date();
  startTime.setHours(10, 0, 0, 0);

  let currentTime = new Date(startTime);

  talks.forEach((talk, index) => {
    const talkStartTime = new Date(currentTime);
    const talkEndTime = new Date(talkStartTime.getTime() + talk.duration * 60000);

    scheduleHtml += `
      <div class="talk" data-categories="${talk.categories.join(',').toLowerCase()}">
        <div class="time">${formatTime(talkStartTime)} - ${formatTime(talkEndTime)}</div>
        <div class="details">
          <h3>${talk.title}</h3>
          <p><strong>Speakers:</strong> ${talk.speakers.join(', ')}</p>
          <p><strong>Category:</strong> ${talk.categories.join(', ')}</p>
          <p>${talk.description}</p>
        </div>
      </div>
    `;

    currentTime = new Date(talkEndTime);

    if (index === 2) { // Lunch break after the 3rd talk
      const lunchStartTime = new Date(currentTime);
      const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60000);
      scheduleHtml += `
        <div class="talk break">
          <div class="time">${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}</div>
          <div class="details">
            <h3>Lunch Break</h3>
          </div>
        </div>
      `;
      currentTime = lunchEndTime;
    } else if (index < talks.length - 1) {
      const breakStartTime = new Date(currentTime);
      const breakEndTime = new Date(breakStartTime.getTime() + 10 * 60000);
      scheduleHtml += `
        <div class="talk break">
          <div class="time">${formatTime(breakStartTime)} - ${formatTime(breakEndTime)}</div>
          <div class="details">
            <h3>Break</h3>
          </div>
        </div>
      `;
      currentTime = breakEndTime;
    }
  });

  return scheduleHtml;
}

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tech Conference 2025</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.6;
      background-color: #f4f4f4;
      color: #333;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 960px;
      margin: 2rem auto;
      padding: 1rem;
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
    }
    header {
      text-align: center;
      margin-bottom: 2rem;
    }
    h1 {
      color: #333;
    }
    #search {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 2rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    .talk {
      display: flex;
      margin-bottom: 1.5rem;
      padding: 1.5rem;
      border-radius: 8px;
      background-color: #fff;
      border: 1px solid #eee;
      transition: all 0.3s ease;
    }
    .talk:not(.break) {
        cursor: pointer;
    }

    .talk:not(.break):hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
    .talk.break {
      background-color: #f9f9f9;
      justify-content: center;
    }
    .time {
      flex: 0 0 120px;
      font-weight: bold;
      color: #666;
    }
    .details {
      flex: 1;
    }
    h3 {
      margin-top: 0;
      color: #007aff;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Tech Conference 2025</h1>
      <p>A one-day event filled with amazing technical talks.</p>
    </header>
    <input type="text" id="search" placeholder="Search by category (e.g., JavaScript, CSS)...">
    <div id="schedule">
      ${generateSchedule(talks)}
    </div>
  </div>
  <script>
    const searchInput = document.getElementById('search');
    const talks = document.querySelectorAll('.talk:not(.break)');

    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase().trim();

      talks.forEach(talk => {
        const categories = talk.dataset.categories.split(',');
        const isVisible = categories.some(category => category.includes(searchTerm));
        
        if (isVisible) {
          talk.style.display = 'flex';
        } else {
          talk.style.display = 'none';
        }
      });
    });
  </script>
</body>
</html>
`;

fs.writeFileSync('index.html', htmlContent);

console.log('index.html has been generated successfully.');
