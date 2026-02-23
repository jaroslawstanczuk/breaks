const determineBreaks = (minutes) => {
    const breaks = [];

    if (minutes >= (6 * 60)) breaks.push(15);
    if (minutes >= (9 * 60)) breaks.push(15);
    if (minutes >= (16 * 60)) breaks.push(15);

    if (minutes >= (7 * 60)){
        breaks.push(45);
        breaks.push(15);
        return breaks;
    }
    
    if (minutes >= (6 * 60)){
        breaks.push(45);
        return breaks;
    }

    if (minutes >= (5 * 60)){
        breaks.push(30);
        return breaks;
    }

    if (minutes >= (4 * 60)){
        breaks.push(15);
        return breaks;
    }
}

const convertToMinutes = (arr) => {
    if (arr.length !== 2) throw Error('Unexpected length of array');
    return (Number(arr[0]) * 60) + Number(arr[1]);
}

const calculateTime = (e) => {
    e.preventDefault();
    const from = document.querySelector('input[name="from"]');
    const until = document.querySelector('input[name="until"]');

    const fromMinutes = convertToMinutes(from.value.split(':'));
    const untilMinutes = convertToMinutes(until.value.split(':'));
    
    const minutes = untilMinutes - fromMinutes;

    //determineBreaks

    const output = document.querySelector('#output');
    const breaks = determineBreaks(minutes);

    output.innerHTML = '';
    breaks.forEach(b => {
        const span = document.createElement('span');
        span.innerText = b;
        span.classList.add(`m${b}`);
        output.appendChild(span);
    });

    //output.innerText = determineBreaks(minutes).join(', ');

    //alert(from.value + until.value);
}

const form = document.querySelector('form');
form.onsubmit = (e) => calculateTime(e);