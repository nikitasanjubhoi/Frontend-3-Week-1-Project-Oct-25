const setBtn = document.getElementById('setBtn');
const timersList = document.getElementById('timersList');

setBtn.addEventListener('click', () => {
    const hours = parseInt(document.getElementById('hours').value) || 0;
    const minutes = parseInt(document.getElementById('minutes').value) || 0;
    const seconds = parseInt(document.getElementById('seconds').value) || 0;

    const totalTime = hours * 3600 + minutes * 60 + seconds;
    if (totalTime <= 0) return;

    createTimer(totalTime);

    document.getElementById('hours').value = '';
    document.getElementById('minutes').value = '';
    document.getElementById('seconds').value = '';
});

function createTimer(time) {
    // Remove "no timers" message if it exists
    const noTimers = document.querySelector('.no-timers');
    if (noTimers) noTimers.remove();

    const timerDiv = document.createElement('div');
    timerDiv.classList.add('timer');

    const timeDisplay = document.createElement('p');
    timeDisplay.textContent = `Time Left: ${formatTime(time)}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';

    timerDiv.append(timeDisplay, deleteBtn);
    timersList.appendChild(timerDiv);

    const interval = setInterval(() => {
        if (time <= 0) {
            clearInterval(interval);
            timerDiv.innerHTML = '';

            const upDisplay = document.createElement('p');
            upDisplay.textContent = 'Timer Is Up !';

            const stopBtn = document.createElement('button');
            stopBtn.textContent = 'Stop';

            timerDiv.append(upDisplay, stopBtn);
            timerDiv.classList.add('up');

            stopBtn.addEventListener('click', () => {
                timerDiv.remove();
                if (!timersList.children.length)
                    timersList.innerHTML = `<p class="no-timers">You have no timers currently!</p>`;
            });
        } else {
            time--;
            timeDisplay.textContent = `Time Left: ${formatTime(time)}`;
        }
    }, 1000);

    deleteBtn.addEventListener('click', () => {
        clearInterval(interval);
        timerDiv.remove();
        if (!timersList.children.length)
            timersList.innerHTML = `<p class="no-timers">You have no timers currently!</p>`;
    });
}

function formatTime(time) {
    const h = String(Math.floor(time / 3600)).padStart(2, '0');
    const m = String(Math.floor((time % 3600) / 60)).padStart(2, '0');
    const s = String(time % 60).padStart(2, '0');
    return `${h} : ${m} : ${s}`;
}