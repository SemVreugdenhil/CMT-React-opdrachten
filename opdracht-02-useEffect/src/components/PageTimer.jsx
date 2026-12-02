import { useState, useEffect } from "react";

const PageTimer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    document.title = `Je bent er al ${seconds} seconden!`;
  }, [seconds]);

  return (
    <section>
      <p>Je bent al {seconds} seconden op deze pagina.</p>
    </section>
  );
};

export default PageTimer;
