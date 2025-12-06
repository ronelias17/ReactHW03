import React, { useEffect, useState } from 'react'

export default function Timer() {

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        let timerInterval = setInterval(() => { setSeconds((pSecond) => pSecond + 1) }, 1000)
        console.log('Timer Started');

        return () => {
            clearInterval(timerInterval)
            console.log('Timer Stopped')
        };
    }, [])

    return (
        <div>
            <br/>
            {seconds} Seconds Have Passed
        </div>
    )
}
