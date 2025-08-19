document.getElementById('uploadForm').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const resume = document.getElementById('resume').value;
    const job = document.getElementById('job').value;
  
    const res = await fetch('/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ resume, job })
    });
  
    const data = await res.json();
    const resultsDiv = document.getElementById('results');
  
    if (data.missingSkills.length === 0) {
      resultsDiv.innerHTML = `<h3>You meet all the required skills! 🎉</h3>`;
    } else {
      resultsDiv.innerHTML = `
        <h3>Missing Skills:</h3>
        <ul>
          ${data.missingSkills.map(skill => `<li>${skill} - <a href="${data.resources[skill]}" target="_blank">Learn</a></li>`).join('')}
        </ul>
      `;
    }
  });
  