import { useEffect, useState } from "react";

function Countdown() {
  const eventDate = new Date("2026-08-01T20:00:00").getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const difference = eventDate - now;

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(
        Math.floor(difference / (1000 * 60 * 60 * 24))
      ).padStart(2, "0"),

      hours: String(
        Math.floor((difference / (1000 * 60 * 60)) % 24)
      ).padStart(2, "0"),

      minutes: String(
        Math.floor((difference / (1000 * 60)) % 60)
      ).padStart(2, "0"),

      seconds: String(
        Math.floor((difference / 1000) % 60)
      ).padStart(2, "0"),
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown">
      <div className="time-box">
        <h3>{time.days}</h3>
        <span>Días</span>
      </div>

      <div className="time-box">
        <h3>{time.hours}</h3>
        <span>Horas</span>
      </div>

      <div className="time-box">
        <h3>{time.minutes}</h3>
        <span>Minutos</span>
      </div>

      <div className="time-box">
        <h3>{time.seconds}</h3>
        <span>Segundos</span>
      </div>
    </div>
  );
}

export default Countdown;