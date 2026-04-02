function getTimeRemaining(endtime) {
  const now = new Date();
  const total = endtime - now.valueOf();
  const seconds = Math.floor( (total/1000) % 60 );
  const minutes = Math.floor( (total/1000/60) % 60 );
  const hours = Math.floor( (total/(1000*60*60)) % 24 );
  const days = Math.floor( total/(1000*60*60*24) );

  return {
    total,
    days,
    hours,
    minutes,
    seconds
  };
}

document.querySelectorAll('.countdown-timer').forEach(timer => {
  const targetTime = parseInt(timer.dataset.target);
  const units = [...timer.querySelectorAll('.countdown-timer__unit')];
  const tick = () => {
    const time = getTimeRemaining(targetTime);
    const numbers = units.map(unit => time[unit.dataset.unit]);
    units.forEach((unit, index) => {
      const number = numbers[index];
      const numberEl = unit.querySelector('.countdown-timer__number');
      if (parseInt(numberEl.innerText) !== number) numberEl.innerText = number > 0 ? number : 0;
    });
    if (timer.dataset.hideEmpty === 'true' && units.length > 0) {
      const firstNotEmpty = numbers.findIndex(number => number > 0);
      if (firstNotEmpty > 0 || firstNotEmpty === -1) {
        units.forEach((unit, index) => {
          if (firstNotEmpty === -1 || index < firstNotEmpty) unit.remove();
        });
        units.splice(0, firstNotEmpty === -1 ? units.length : firstNotEmpty);
        if (units.length === 0) {
          if (timer.dataset.completeAction === 'none') timer.remove();
          else timer.querySelector('.countdown-timer__list').remove();
        }
      }
    }
    if (time.total > 0 && (units.length > 0 || time.seconds !== 0)) {
      setTimeout(tick, 1000);
    } else {
      const handleComplete = () => {
        switch (timer.dataset.completeAction) {
          case 'redirect':
            document.location.href = timer.dataset.redirect;
            break;
          case 'text':
            timer.querySelector('.countdown-timer__complete-text').removeAttribute('hidden');
            break;
        }
      };
      if (timer.dataset.active === 'true') handleComplete();
      else {
        timer.addEventListener('active', handleComplete);
      }
    }
  };

  tick();

  timer.classList.add('init');
});
